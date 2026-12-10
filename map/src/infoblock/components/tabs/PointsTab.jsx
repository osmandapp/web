import {
    Box,
    Button,
    Collapse,
    Divider,
    IconButton,
    ListItemIcon,
    ListItemText,
    MenuItem,
    Paper,
    Tooltip,
    Typography,
} from '@mui/material';
import ContentCutOutlinedIcon from '@mui/icons-material/ContentCutOutlined';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DragDropContext, Draggable, Droppable } from '@hello-pangea/dnd';
import { TabScrollerContext } from './TabPanels';
import { getSegments, isGapPoint, legProfile, profileRangeAfter, profileRangeBefore } from './routeGroups';
import RouteTypeMenu from './RouteTypeMenu';
import VirtualizedList from '../../../frame/components/VirtualizedList';
import AppContext from '../../../context/AppContext';
import PointManager from '../../../manager/PointManager';
import TracksManager from '../../../manager/track/TracksManager';
import ThreeDotsButton from '../../../frame/components/btns/ThreeDotsButton';
import ActionsMenu from '../../../menu/actions/ActionsMenu';
import ActionsMenuItems from '../../../frame/components/other/ActionsMenuItems';
import itemStyles from '../../../frame/components/items/items.module.css';
import { ReactComponent as ChevronIcon } from '../../../assets/icons/ic_action_arrow_up.svg';
import DividerWithMargin from '../../../frame/components/dividers/DividerWithMargin';
import ThickDivider from '../../../frame/components/dividers/ThickDivider';
import MenuItemWithLines from '../../../menu/components/MenuItemWithLines';
import { getBearing, getDistance } from '../../../util/Utils';
import {
    convertMeters,
    getLargeLengthUnit,
    getSmallLengthUnit,
    LARGE_UNIT,
} from '../../../menu/settings/units/UnitsConverter';
import styles from '../../../menu/trackfavmenu.module.css';
import titleStyles from '../../../frame/components/titles/titles.module.css';
import emptyStyles from '../../../menu/errors/errors.module.css';
import local from './routepoints.module.css';
import { ReactComponent as PlanRouteIcon } from '../../../assets/menu/ic_action_plan_route.svg';
import { ReactComponent as DeleteIcon } from '../../../assets/icons/ic_action_delete_outlined.svg';
import { ReactComponent as RemoveIcon } from '../../../assets/icons/ic_custom_delete.svg';
import { ReactComponent as TrimBeforeIcon } from '../../../assets/icons/ic_action_trim_left.svg';
import { ReactComponent as TrimAfterIcon } from '../../../assets/icons/ic_action_trim_right.svg';
import { ReactComponent as SplitBeforeIcon } from '../../../assets/icons/ic_action_split_before.svg';
import { ReactComponent as SplitAfterIcon } from '../../../assets/icons/ic_action_split_after.svg';
import { ReactComponent as NewSegmentIcon } from '../../../assets/icons/ic_action_new_segment.svg';
import { ReactComponent as JoinIcon } from '../../../assets/icons/ic_action_join_segments.svg';

/*
 * PROTOTYPE #3480: Route tab = iOS PlanRouteRouteViewController functions, drawn with the web guideline pieces
 * (SubTitle row, styles.item rows, ThreeDotsButton + ActionsMenu, ChevronItem, Empty block, new-style dialog).
 * Leg i -> i+1 is routed with points[i].profile; a point is listed under the profile of the leg that ends in it,
 * the first point of a segment under its first leg (same grouping as iOS).
 */

// long tracks (recorded ones have thousands of points): virtualized rows, no drag
const VIRTUAL_FROM_POINTS = 300;
const ESTIMATED_ROW_HEIGHT = 68;
const NO_DRAG = { innerRef: null, draggableProps: {}, dragHandleProps: {} };
const NOT_DRAGGING = { isDragging: false };

export default function PointsTab({ width }) {
    const ctx = useContext(AppContext);
    const { t, i18n } = useTranslation();

    const rowAnchors = useRef({}); // stable refs: ctx.openedPopper is compared by identity
    const [rowMenu, setRowMenu] = useState(null); // { kind: 'point'|'group'|'segment', index, anchor }
    const [selectedId, setSelectedId] = useState(null);
    const [typeMenu, setTypeMenu] = useState(null);
    const [cutFrom, setCutFrom] = useState(null); // point id: "Cut after this point" waits for the end point
    const [cutTo, setCutTo] = useState(null); // picked end point id, the cut is made by Apply
    const scrollerRef = useContext(TabScrollerContext);
    // VirtualizedList subscribes to the scroller once, at its mount: mount it after the scroller exists
    const [scrollerReady, setScrollerReady] = useState(false);
    useEffect(() => {
        if (scrollerRef?.current && !scrollerReady) {
            setScrollerReady(true);
        }
    });
    const continueAnchor = useRef(null);
    const [collapsed, setCollapsed] = useState({}); // 'seg:<start>' / 'group:<start>' -> true
    const toggle = (key) => setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
    const rowEls = useRef({});

    const points = ctx.selectedGpxFile?.points ?? [];
    const segments = getSegments(points);
    const profiles = ctx.trackRouter?.listProfiles?.() ?? [];
    // iOS pendingEmptySegmentIndex / isAddNewSegmentAllowed: after "Start new segment" the last point ends with a gap
    const pendingSegment = points.length > 0 && isGapPoint(points[points.length - 1]);
    const canStartNewSegment = points.length > 1 && !pendingSegment;

    // a click on a route point on the map selects its row and scrolls the list to it
    const onMapPointRef = useRef(null);
    const pendingScrollRef = useRef(null); // { id, tries } while the row of a long track is not rendered yet
    const virtualBoxRef = useRef(null);
    useEffect(() => {
        const onMapPoint = (e) => onMapPointRef.current?.(e.detail?.pointId);
        window.addEventListener('osmand-route-point-click', onMapPoint);
        return () => window.removeEventListener('osmand-route-point-click', onMapPoint);
    }, []);

    function rowElement(id) {
        const el = rowEls.current[id];
        return el?.isConnected ? el : null;
    }

    // virtualized list: jump to the estimated offset of the row, the row is put in view once rendered
    function scrollToRow(id) {
        const el = rowElement(id);
        if (el) {
            pendingScrollRef.current = null;
            el.scrollIntoView({ block: 'center' });
            return;
        }
        const scroller = scrollerRef?.current;
        const box = virtualBoxRef.current;
        const rows = virtualRows();
        const rowIndex = rows.findIndex((row) => row.pointId === id);
        if (!scroller || !box || rowIndex < 0) {
            return;
        }
        const scrollerTop = scroller.getBoundingClientRect().top;
        // measure from the rows rendered now: their offset and real height; else from the list top
        const rendered = rows
            .map((row, i) => ({ i, el: row.pointId != null ? rowElement(row.pointId) : null }))
            .filter(({ el }) => el);
        let target;
        if (rendered.length > 1) {
            const first = rendered[0];
            const last = rendered[rendered.length - 1];
            const rowHeight =
                (last.el.getBoundingClientRect().top - first.el.getBoundingClientRect().top) / (last.i - first.i);
            target = first.el.getBoundingClientRect().top - scrollerTop + (rowIndex - first.i) * rowHeight;
        } else {
            target = box.getBoundingClientRect().top - scrollerTop + rowIndex * ESTIMATED_ROW_HEIGHT;
        }
        scroller.scrollTop += target - scroller.clientHeight / 2;
        const tries = (pendingScrollRef.current?.id === id ? pendingScrollRef.current.tries : 0) + 1;
        pendingScrollRef.current = { id, tries };
        if (tries < 5) {
            // react-window renders the rows of the new offset on the scroll event
            setTimeout(() => pendingScrollRef.current?.id === id && scrollToRow(id), 60);
        }
    }

    onMapPointRef.current = (id) => {
        if (cutFrom != null) {
            pickCutEnd(points.findIndex((p) => p.id === id));
            return;
        }
        setSelectedId(id);
        pendingScrollRef.current = null;
        scrollToRow(id);
    };

    // "Cut after this point": the end point is a later point of the same segment, picked in the list or on the map
    const cutIndex = cutFrom != null ? points.findIndex((p) => p.id === cutFrom) : -1;
    const cutSeg = cutIndex >= 0 ? segments.find((sg) => cutIndex >= sg.start && cutIndex <= sg.end) : null;

    function canCutTo(index) {
        return !!cutSeg && index > cutIndex && index <= cutSeg.end;
    }

    const cutToIndex = cutTo != null ? points.findIndex((p) => p.id === cutTo) : -1;

    // a click picks the end point: the points between are shown as removed, the map moves to the end point
    function pickCutEnd(index) {
        if (!canCutTo(index)) {
            return;
        }
        setCutTo(points[index].id);
        ctx.setSelectedGpxFile((prev) => ({ ...prev, showPoint: { ...points[index], routePoint: true } }));
        scrollToRow(points[index].id);
    }

    // bar title: "Point - 104", with the end picked "Point - 104–1648" (named points: "Name – Name")
    function cutTitle() {
        const number = (i) => i - cutSeg.start + 1;
        if (cutToIndex < 0) {
            return points[cutIndex].name || `${t('shared_string_point')} - ${number(cutIndex)}`;
        }
        if (!points[cutIndex].name && !points[cutToIndex].name) {
            return `${t('shared_string_point')} - ${number(cutIndex)}–${number(cutToIndex)}`;
        }
        return [cutIndex, cutToIndex]
            .map((i) => points[i].name || `${t('shared_string_point')} - ${number(i)}`)
            .join(' – ');
    }

    // the part that goes away is drawn red on the map (LocalClientTrackLayer)
    useEffect(() => {
        let latlngs = null;
        if (cutIndex >= 0 && cutToIndex > cutIndex) {
            latlngs = [];
            for (let i = cutIndex + 1; i <= cutToIndex; i++) {
                const leg = points[i].geometry?.length > 0 ? points[i].geometry : [points[i - 1], points[i]];
                leg.forEach((v) => latlngs.push([v.lat, v.lng]));
            }
        }
        window.dispatchEvent(new CustomEvent('osmand-route-cut-preview', { detail: { latlngs } }));
    }, [cutIndex, cutToIndex, points]);

    useEffect(
        () => () => window.dispatchEvent(new CustomEvent('osmand-route-cut-preview', { detail: { latlngs: null } })),
        []
    );

    function startCut(index) {
        setCutTo(null);
        setCutFrom(points[index].id);
    }

    function cancelCut() {
        setCutFrom(null);
        setCutTo(null);
    }

    function applyCut() {
        if (canCutTo(cutToIndex)) {
            PointManager.cutBetween(cutIndex, cutToIndex, ctx);
        }
        cancelCut();
    }

    useEffect(() => {
        if (cutFrom != null && cutIndex < 0) {
            cancelCut(); // the point is gone (undo, delete)
        }
        if (cutFrom == null) {
            return;
        }
        PointManager.setPickingCutEnd(true);
        const onKey = (e) => e.key === 'Escape' && cancelCut();
        window.addEventListener('keydown', onKey);
        return () => {
            PointManager.setPickingCutEnd(false);
            window.removeEventListener('keydown', onKey);
        };
    }, [cutFrom, cutIndex]);

    function selectPoint(point) {
        if (cutFrom != null) {
            pickCutEnd(points.findIndex((p) => p.id === point.id));
            return;
        }
        setSelectedId(point.id);
        ctx.setSelectedGpxFile((prev) => ({ ...prev, showPoint: { ...point, routePoint: true } }));
    }

    function profileInfo(key) {
        if (!key) {
            return null;
        }
        if (key === TracksManager.PROFILE_LINE) {
            const line = profiles.find((p) => p.key === key);
            return { key, name: t('plan_route_straight_line'), icon: line?.icon, color: line?.color ?? '#727272' };
        }
        return profiles.find((p) => p.key === key) ?? { key, name: key, icon: null, color: '#727272' };
    }

    function formatDistance(m) {
        if (!m) {
            return '';
        }
        if (m < 1000) {
            return `${Math.round(convertMeters(m, ctx.unitsSettings.len))} ${t(getSmallLengthUnit(ctx))}`;
        }
        const value = convertMeters(m, ctx.unitsSettings.len, LARGE_UNIT);
        const fmt = new Intl.NumberFormat(i18n.language, { maximumFractionDigits: value >= 100 ? 0 : 2 });
        return `${fmt.format(value)} ${t(getLargeLengthUnit(ctx))}`;
    }

    // distance from the segment start, one pass for all points
    const fromStart = [];
    segments.forEach((seg) => {
        let sum = 0;
        for (let j = seg.start; j <= seg.end; j++) {
            sum += j > seg.start ? (points[j].dist ?? 0) : 0;
            fromStart[j] = sum;
        }
    });

    function distanceFromSegmentStart(index) {
        return fromStart[index] ?? 0;
    }

    function segmentDistance(seg) {
        return seg.groups.reduce((s, g) => s + (g.distance ?? 0), 0);
    }

    // route type dropdown at the clicked row: { anchor, from, to } changes legs from..to, { anchor, next } - the
    // type of the points added next; a click on a type applies it
    function changeRange(from, to, anchor) {
        setTypeMenu({ anchor, from, to, current: legProfile(points, from) });
    }

    function changeNext() {
        setTypeMenu({ anchor: continueAnchor, next: true, current: ctx.trackRouter?.getProfile?.()?.profile });
    }

    function groupLegStart(seg, group) {
        return group.start === seg.start ? seg.start : group.start - 1;
    }

    function changeGroup(seg, group, anchor) {
        changeRange(groupLegStart(seg, group), group.end, anchor);
    }

    // iOS point menu: before = legs of the point's group up to the point, after = from the point to the end of
    // the group of the next leg
    function segmentOf(index) {
        return segments.find((sg) => index >= sg.start && index <= sg.end) ?? segments[0];
    }

    function changeBefore(index, anchor) {
        const { from, to } = profileRangeBefore(points, index);
        changeRange(from, to, anchor);
    }

    function changeAfter(index, anchor) {
        const { from, to } = profileRangeAfter(points, index);
        changeRange(from, to, anchor);
    }

    // iOS pointMoveRanges: a point moves only inside its own profile group, one drop zone per group
    const onDragEnd = useCallback(
        (result) => {
            const { source, destination } = result;
            if (!destination || destination.droppableId !== source.droppableId || !ctx.selectedGpxFile) {
                return;
            }
            const start = Number(source.droppableId.split(':')[1]);
            if (source.index !== destination.index) {
                PointManager.reorder(start + source.index, start + destination.index, ctx);
            }
        },
        [ctx.trackRouter, ctx.selectedGpxFile]
    );

    // ---------- menus ----------

    function pointActions(index) {
        const items = PointManager.getPointMenuItems(points, index);
        const run = (fn) => () => {
            setRowMenu(null);
            fn();
        };
        const profileChange = (fn) => () => {
            const anchor = rowMenu.anchor;
            setRowMenu(null);
            fn(index, anchor);
        };
        const list = [
            items.trimBefore && {
                id: 'se-route-point-trim-before',
                icon: <TrimBeforeIcon />,
                label: t('trim_before'),
                onClick: run(() => PointManager.trimBefore(index, ctx)),
            },
            items.trimAfter && {
                id: 'se-route-point-trim-after',
                icon: <TrimAfterIcon />,
                label: t('trim_after'),
                onClick: run(() => PointManager.trimAfter(index, ctx)),
            },
            index < segmentOf(index).end - 1 && {
                id: 'se-route-point-cut-after',
                icon: <ContentCutOutlinedIcon />,
                label: t('web:plan_route_cut_after'),
                onClick: run(() => startCut(index)),
            },
            items.splitBefore && {
                id: 'se-route-point-split-before',
                icon: <SplitBeforeIcon />,
                label: t('plan_route_split_before'),
                onClick: run(() => PointManager.split(index - 1, ctx)),
            },
            items.splitAfter && {
                id: 'se-route-point-split-after',
                icon: <SplitAfterIcon />,
                label: t('plan_route_split_after'),
                onClick: run(() => PointManager.split(index, ctx)),
            },
            (items.joinBefore || items.joinAfter) && {
                id: 'se-route-point-join',
                icon: <JoinIcon />,
                label: t('join_segments'),
                onClick: run(() => PointManager.join(items.joinBefore ? index - 1 : index, ctx)),
            },
            items.profileBefore && {
                id: 'se-route-point-profile-before',
                icon: profileIcon(legProfile(points, index - 1)),
                label: t('change_route_type_before'),
                onClick: profileChange(changeBefore),
            },
            items.profileAfter && {
                id: 'se-route-point-profile-after',
                icon: profileIcon(legProfile(points, index)),
                label: t('change_route_type_after'),
                onClick: profileChange(changeAfter),
            },
            {
                id: 'se-route-point-delete',
                icon: <DeleteIcon />,
                label: t('delete_point'),
                onClick: run(() => PointManager.deletePoint(index, ctx)),
            },
        ].filter(Boolean);
        // dividers between the iOS groups: trim | split/join | route type | delete
        const groupOf = (id) =>
            id.includes('trim') || id.includes('cut')
                ? 0
                : id.includes('split') || id.includes('join')
                  ? 1
                  : id.includes('profile')
                    ? 2
                    : 3;
        return list.map((it, i) => ({ ...it, dividerBefore: i > 0 && groupOf(it.id) !== groupOf(list[i - 1].id) }));
    }

    function rowMenuItems() {
        if (!rowMenu) {
            return [];
        }
        if (rowMenu.kind === 'point') {
            return pointActions(rowMenu.index);
        }
        const seg = segments[rowMenu.seg];
        const group = seg.groups[rowMenu.group];
        return [
            {
                id: 'se-route-group-change-type',
                icon: profileIcon(group.profile),
                label: t('change_mode'),
                onClick: () => {
                    const anchor = rowMenu.anchor;
                    setRowMenu(null);
                    changeGroup(seg, group, anchor);
                },
            },
        ];
    }

    // ---------- pieces ----------

    function profileIcon(key) {
        const info = profileInfo(key);
        return info?.icon ?? <Box sx={{ width: 24, height: 24 }} />;
    }

    function rowAnchor(id) {
        if (!rowAnchors.current[id]) {
            rowAnchors.current[id] = { current: null };
        }
        return rowAnchors.current[id];
    }

    function rowMenuButton(id, menu) {
        return (
            <ThreeDotsButton
                name={'route_menu_' + id}
                tip={'shared_string_menu'}
                id={id}
                setOpenActions={() => setRowMenu({ ...menu, anchor: rowAnchor(id) })}
                anchorEl={rowAnchor(id)}
            />
        );
    }

    // section header in one line: title on the left, distance on the right (like the type rows)
    function expandIcon(expanded) {
        return expanded ? (
            <ExpandLessIcon sx={{ color: 'var(--text-secondary)' }} />
        ) : (
            <ExpandMoreIcon sx={{ color: 'var(--text-secondary)' }} />
        );
    }

    function sectionTitle({ id, title, info, onToggle, expanded }) {
        return (
            <MenuItem
                id={id}
                className={`${titleStyles.subtitleItem} ${local.sectionRow}`}
                onClick={onToggle}
                disableRipple={!onToggle}
                sx={{ cursor: onToggle ? 'pointer' : 'default' }}
            >
                {onToggle && <Box className={local.expand}>{expandIcon(expanded)}</Box>}
                <ListItemText>
                    <Typography className={local.sectionTitle} noWrap>
                        {title}
                    </Typography>
                </ListItemText>
                {info && (
                    <Typography variant="inherit" className={local.secondary} noWrap>
                        {info}
                    </Typography>
                )}
            </MenuItem>
        );
    }

    // iOS PlanRouteRouteViewController.makeSections: header subtitle is the distance for a multi-type segment,
    // "Type · distance" for a routed single-type segment, nothing for a straight line
    function segmentSubtitle(seg) {
        const dist = formatDistance(segmentDistance(seg));
        if (seg.groups.length > 1) {
            return dist;
        }
        const profile = seg.groups[0]?.profile;
        if (!profile || profile === TracksManager.PROFILE_LINE) {
            return null;
        }
        return [profileInfo(profile)?.name, dist].filter(Boolean).join(' · ');
    }

    function segmentTitle(seg) {
        return segments.length > 1 || pendingSegment
            ? t('segments_count', { number: seg.index + 1 })
            : t('route_points');
    }

    function renderSegmentHeader(seg) {
        return (
            <>
                {seg.index > 0 && <ThickDivider />}
                {sectionTitle({
                    id: `se-track-segment-${seg.index}`,
                    title: segmentTitle(seg),
                    info: segmentSubtitle(seg),
                    onToggle: () => toggle(`seg:${seg.start}`),
                    expanded: !collapsed[`seg:${seg.start}`],
                })}
            </>
        );
    }

    // iOS PlanRouteSegmentGapCell: "distance · bearing°" between two segments
    function renderGap(seg) {
        const a = points[seg.end];
        const b = points[seg.end + 1];
        if (!b) {
            return null;
        }
        const bearing = Math.round(getBearing(a.lat, a.lng, b.lat, b.lng));
        return (
            <Box className={local.gapRow} id={`se-route-gap-${seg.index}`}>
                <Box className={local.gapCapsule}>
                    {`${formatDistance(getDistance(a.lat, a.lng, b.lat, b.lng))} · ${bearing}°`}
                </Box>
            </Box>
        );
    }

    // iOS PlanRouteProfileGroupCell: icon, type name, distance; a full-width separator above it
    function renderGroupRow(seg, groupIndex) {
        const group = seg.groups[groupIndex];
        const info = profileInfo(group.profile);
        return (
            <>
                {groupIndex > 0 && <Divider />}
                <MenuItem
                    id={`se-route-group-${seg.index}-${groupIndex}`}
                    className={`${styles.item} ${local.pointRow}`}
                    onClick={() => toggle(`group:${group.start}`)}
                >
                    <Box className={local.expand}>{expandIcon(!collapsed[`group:${group.start}`])}</Box>
                    <ListItemIcon className={styles.icon}>{profileIcon(group.profile)}</ListItemIcon>
                    <ListItemText>
                        <Typography variant="inherit" noWrap>
                            {info?.name ?? t('plan_route_straight_line')}
                        </Typography>
                    </ListItemText>
                    <Typography variant="inherit" className={local.secondary} noWrap>
                        {formatDistance(group.distance)}
                    </Typography>
                    {rowMenuButton(`se-route-group-menu-${seg.index}-${groupIndex}`, {
                        kind: 'group',
                        seg: seg.index,
                        group: groupIndex,
                    })}
                </MenuItem>
                {!collapsed[`group:${group.start}`] && <DividerWithMargin margin={'104px'} />}
            </>
        );
    }

    function pointSubtitle(index, seg) {
        if (index === seg.start) {
            return t('start_point');
        }
        const dist = formatDistance(distanceFromSegmentStart(index));
        if (index === seg.end) {
            return [dist, t('route_descr_destination')].filter(Boolean).join(' · ');
        }
        const prev = points[index - 1];
        const bearing = Math.round(getBearing(prev.lat, prev.lng, points[index].lat, points[index].lng));
        return [dist, `${bearing}°`].filter(Boolean).join(' · ');
    }

    function renderPointItem(point, index, provided, snapshot) {
        const seg = segments.find((s) => index >= s.start && index <= s.end) ?? segments[0];
        const groupIndex = seg.groups.findIndex((g) => index >= g.start && index <= g.end);
        const group = seg.groups[groupIndex];
        const multiProfile = seg.groups.length > 1;
        const color = profileInfo(group?.profile)?.color ?? '#727272';
        const number = index - seg.start + 1;
        const selected = point.id != null && point.id === selectedId;
        const nextIsGroup = multiProfile && group && index === group.end && index !== seg.end;
        const cutStart = cutFrom != null && (index === cutIndex || index === cutToIndex);
        const cutRemoved = cutToIndex >= 0 && index > cutIndex && index < cutToIndex;
        const cutDimmed = cutFrom != null && !cutStart && !cutRemoved && !canCutTo(index);
        return (
            <div
                ref={provided.innerRef}
                {...provided.draggableProps}
                style={{ ...provided.draggableProps.style, userSelect: 'none' }}
            >
                <MenuItem
                    id={`se-track-point-${index}`}
                    ref={(el) => (rowEls.current[point.id] = el)}
                    className={`${styles.item} ${local.pointRow}`}
                    onClick={() => selectPoint(point)}
                    {...provided.dragHandleProps}
                    sx={{
                        background: snapshot.isDragging
                            ? '#f0f6ff'
                            : cutRemoved
                              ? 'rgba(255, 59, 48, 0.08)'
                              : selected || cutStart
                                ? 'rgba(35, 122, 255, 0.08)'
                                : 'white',
                        opacity: cutDimmed ? 0.4 : 1,
                        cursor: 'grab',
                    }}
                >
                    <Tooltip title={t('delete_point')} arrow placement="bottom" disableInteractive>
                        <IconButton
                            id={`se-track-point-delete-${index}`}
                            className={local.deleteButton}
                            onClick={(e) => {
                                e.stopPropagation();
                                PointManager.deletePoint(index, ctx);
                            }}
                        >
                            <RemoveIcon />
                        </IconButton>
                    </Tooltip>
                    <ListItemIcon className={styles.icon}>
                        <Box className={local.number} sx={{ background: color }}>
                            {number < 1000 ? number : null}
                        </Box>
                    </ListItemIcon>
                    <ListItemText>
                        <MenuItemWithLines
                            name={point.name || `${t('shared_string_point')} - ${number}`}
                            maxLines={1}
                        />
                        <Typography variant="body2" className={styles.groupInfo} noWrap>
                            {pointSubtitle(index, seg)}
                        </Typography>
                    </ListItemText>
                    {cutFrom == null && rowMenuButton(`se-track-point-menu-${index}`, { kind: 'point', index })}
                </MenuItem>
                {!snapshot.isDragging && !nextIsGroup && index !== seg.end && <DividerWithMargin margin={'104px'} />}
            </div>
        );
    }

    function renderGroupPoints(seg, group) {
        const droppableId = `group:${group.start}`;
        return (
            <Droppable droppableId={droppableId}>
                {(provided) => (
                    <div ref={provided.innerRef} {...provided.droppableProps}>
                        {points.slice(group.start, group.end + 1).map((point, i) => (
                            <Draggable
                                key={point.id ?? group.start + i}
                                draggableId={`point:${point.id ?? group.start + i}`}
                                index={i}
                            >
                                {(dragProvided, snapshot) =>
                                    renderPointItem(point, group.start + i, dragProvided, snapshot)
                                }
                            </Draggable>
                        ))}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        );
    }

    // iOS routeRows: "Continue with a different type" is the last row of the last segment
    function renderContinue() {
        return (
            <>
                <DividerWithMargin margin={'16px'} sx={{ mr: '16px' }} />
                <MenuItem
                    id="se-route-continue-different-type"
                    ref={continueAnchor}
                    className={styles.item}
                    onClick={changeNext}
                >
                    <ListItemIcon className={styles.icon}>{nextProfile?.icon}</ListItemIcon>
                    <ListItemText>
                        <Typography variant="inherit" noWrap>
                            {t('plan_route_continue_with_different_type')}
                        </Typography>
                        <Typography variant="body2" className={styles.groupInfo} noWrap>
                            {`${t('shared_string_next')}: ${nextProfile?.name ?? ''}`}
                        </Typography>
                    </ListItemText>
                    <ChevronIcon className={itemStyles.sectionRowChevron} />
                </MenuItem>
            </>
        );
    }

    function renderSegment(seg) {
        const multiProfile = seg.groups.length > 1;
        return (
            <React.Fragment key={`seg-${seg.start}`}>
                {renderSegmentHeader(seg)}
                <Collapse in={!collapsed[`seg:${seg.start}`]}>
                    {seg.groups.map((group, g) => (
                        <React.Fragment key={`group-${group.start}`}>
                            {multiProfile && renderGroupRow(seg, g)}
                            <Collapse in={!multiProfile || !collapsed[`group:${group.start}`]}>
                                {renderGroupPoints(seg, group)}
                            </Collapse>
                        </React.Fragment>
                    ))}
                    {seg.index === segments.length - 1 && !pendingSegment && renderContinue()}
                </Collapse>
                {isGapPoint(points[seg.end]) && renderGap(seg)}
            </React.Fragment>
        );
    }

    // rows of the virtualized list: the same pieces as renderSegment, collapsed parts left out
    function virtualRows() {
        const rows = [];
        segments.forEach((seg) => {
            rows.push({ key: `h${seg.start}`, render: () => renderSegmentHeader(seg) });
            if (collapsed[`seg:${seg.start}`]) {
                return;
            }
            const multiProfile = seg.groups.length > 1;
            seg.groups.forEach((group, g) => {
                if (multiProfile) {
                    rows.push({ key: `g${group.start}`, render: () => renderGroupRow(seg, g) });
                    if (collapsed[`group:${group.start}`]) {
                        return;
                    }
                }
                for (let i = group.start; i <= group.end; i++) {
                    rows.push({
                        key: `p${points[i].id ?? i}`,
                        pointId: points[i].id,
                        render: () => renderPointItem(points[i], i, NO_DRAG, NOT_DRAGGING),
                    });
                }
            });
            if (seg.index === segments.length - 1 && !pendingSegment) {
                rows.push({ key: 'continue', render: () => renderContinue() });
            }
            if (isGapPoint(points[seg.end])) {
                rows.push({ key: `gap${seg.start}`, render: () => renderGap(seg) });
            }
        });
        return rows;
    }

    // ---------- render ----------

    if (points.length === 0) {
        return (
            <Box className={emptyStyles.block} id="se-route-points-empty">
                <PlanRouteIcon className={emptyStyles.icon} />
                <Box className={emptyStyles.info}>
                    <Typography className={emptyStyles.title}>{t('plan_route_no_points_title')}</Typography>
                    <Typography className={emptyStyles.text}>{t('web:plan_route_no_points_descr')}</Typography>
                </Box>
            </Box>
        );
    }

    const nextProfile =
        profileInfo(ctx.trackRouter?.getProfile?.()?.profile) ?? profileInfo(TracksManager.PROFILE_LINE);

    return (
        <Box minWidth={width} className={local.list}>
            {cutFrom != null && cutIndex >= 0 && (
                <Box id="se-route-cut-bar" className={local.cutBar}>
                    <ContentCutOutlinedIcon className={local.cutIcon} />
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                        <Typography variant="inherit" noWrap>
                            {cutTitle()}
                        </Typography>
                        {cutToIndex >= 0 && (
                            <Typography variant="body2" className={styles.groupInfo} noWrap>
                                {formatDistance(fromStart[cutToIndex] - fromStart[cutIndex])}
                            </Typography>
                        )}
                    </Box>
                    <Button id="se-route-cut-cancel" className={local.cutCancel} onClick={cancelCut}>
                        {t('shared_string_cancel')}
                    </Button>
                    <Button
                        id="se-route-cut-apply"
                        className={local.cutCancel}
                        disabled={cutToIndex < 0}
                        onClick={applyCut}
                    >
                        {t('web:plan_route_cut')}
                    </Button>
                </Box>
            )}
            {points.length > VIRTUAL_FROM_POINTS ? (
                scrollerReady && (
                    <div ref={virtualBoxRef}>
                        <VirtualizedList
                            items={virtualRows()}
                            renderItem={(row) => row.render()}
                            getItemKey={(row) => row.key}
                            estimatedItemHeight={ESTIMATED_ROW_HEIGHT}
                            scrollerRef={scrollerRef}
                        />
                    </div>
                )
            ) : (
                <DragDropContext onDragEnd={onDragEnd}>{segments.map(renderSegment)}</DragDropContext>
            )}
            {pendingSegment && (
                <>
                    <ThickDivider />
                    {sectionTitle({
                        id: `se-track-segment-${segments.length}`,
                        title: t('segments_count', { number: segments.length + 1 }),
                    })}
                    <Box className={emptyStyles.block} id="se-route-segment-empty">
                        <PlanRouteIcon className={emptyStyles.icon} />
                        <Box className={emptyStyles.info}>
                            <Typography className={emptyStyles.title}>{t('plan_route_no_points_title')}</Typography>
                            <Typography className={emptyStyles.text}>{t('web:plan_route_no_points_descr')}</Typography>
                        </Box>
                    </Box>
                </>
            )}
            {pendingSegment && renderContinue()}
            {canStartNewSegment && (
                <>
                    <ThickDivider />
                    <MenuItem
                        id="se-route-start-new-segment"
                        className={styles.item}
                        onClick={() => PointManager.startNewSegment(ctx)}
                    >
                        <ListItemIcon className={styles.icon}>
                            <NewSegmentIcon />
                        </ListItemIcon>
                        <ListItemText>
                            <Typography variant="inherit" noWrap>
                                {t('gpx_start_new_segment')}
                            </Typography>
                        </ListItemText>
                    </MenuItem>
                </>
            )}

            {typeMenu && <RouteTypeMenu menu={typeMenu} onClose={() => setTypeMenu(null)} />}
            {rowMenu && (
                <ActionsMenu
                    open={true}
                    setOpen={(open) => !open && setRowMenu(null)}
                    anchorEl={rowMenu.anchor}
                    actions={
                        <Paper id="se-route-row-actions" className={styles.actions}>
                            <ActionsMenuItems items={rowMenuItems()} />
                        </Paper>
                    }
                />
            )}
        </Box>
    );
}
