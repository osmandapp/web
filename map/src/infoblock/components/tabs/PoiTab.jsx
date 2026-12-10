import { useContext, useMemo, useRef, useState } from 'react';
import {
    Box,
    Button,
    IconButton,
    ListItemIcon,
    ListItemText,
    Menu,
    MenuItem,
    Tooltip,
    Typography,
} from '@mui/material';
import { DeleteOutline, MoreVert, Visibility, VisibilityOff } from '@mui/icons-material';
import isEmpty from 'lodash-es/isEmpty';
import AppContext, { OBJECT_TYPE_CLOUD_TRACK } from '../../../context/AppContext';
import PointManager from '../../../manager/PointManager';
import TracksManager, { getResolvedPointsGroups, isWptGroupShown } from '../../../manager/track/TracksManager';
import { updateGroupsVisibility } from '../../../manager/track/TrackAppearanceManager';
import { favoriteIdFromLatLng, resolveWptAppearance } from '../../../manager/FavoritesManager';
import { createPoiIcon } from '../../../map/markers/MarkerOptions';
import { stripHtml } from '../../../frame/components/editor/htmlUtils';
import { confirm } from '../../../dialogs/GlobalConfirmationDialog';
import styles from '../../../menu/trackfavmenu.module.css';
import WaypointsTab from './WaypointsTab';

// Plan Route redesign (#3480): POI tab laid out like iOS PlanRoutePoiViewController —
// a header per waypoint group (name, "N points", ⋮ menu) and rows with icon, name and one info line.
// Only existing actions: open point, delete point, show/hide group (web), delete group (iOS), clear all (web).

function groupWpts(wpts) {
    const groups = {};
    (wpts || []).forEach((wpt, index) => {
        if (wpt.lat == null || wpt.lon == null || Number.isNaN(wpt.lat) || Number.isNaN(wpt.lon)) {
            return;
        }
        const g = wpt.category ?? '';
        (groups[g] = groups[g] || []).push({ wpt, index });
    });
    const az = (a, b) => (a > b) - (a < b);
    Object.values(groups).forEach((points) => points.sort((a, b) => az(a.wpt.name, b.wpt.name)));
    return Object.keys(groups)
        .sort(az)
        .map((name) => ({ name, points: groups[name] }));
}

function infoLine(wpt) {
    const date = wpt.time > 0 ? new Date(wpt.time).toLocaleDateString() : '';
    return [wpt.address, stripHtml(wpt.desc)?.replace(/\n/g, ' '), date].filter(Boolean).join(' · ');
}

function PoiGroupHeader({ ctx, group, visible, pointsCount, debouncerTimer }) {
    const [anchor, setAnchor] = useState(null);
    const title = group || 'Waypoints';

    function toggleVisible() {
        setAnchor(null);
        updateGroupsVisibility(ctx, [group], visible, debouncerTimer);
    }

    function deleteGroup() {
        setAnchor(null);
        confirm({
            ctx,
            text: `Delete group "${title}" and its ${pointsCount} points?`,
            callback: () => {
                ctx.setSelectedGpxFile((track) => {
                    const pointsGroups = { ...(track.pointsGroups || {}) };
                    delete pointsGroups[group];
                    return {
                        ...track,
                        wpts: track.wpts.filter((w) => (w.category ?? '') !== group),
                        pointsGroups,
                        updateLayers: true,
                        wptChangedFlag: (track.wptChangedFlag || 0) + 1,
                    };
                });
                TracksManager.updateState(ctx);
            },
        });
    }

    return (
        <Box
            id={`se-wpt-group-header-${group || 'waypoints'}`}
            sx={{ display: 'flex', alignItems: 'center', px: 2, pt: 2, pb: 1, gap: 1 }}
        >
            <Box sx={{ flex: 1, minWidth: 0, opacity: visible ? 1 : 0.5 }}>
                <Typography noWrap sx={{ fontSize: 16, fontWeight: 600 }}>
                    {title}
                </Typography>
                <Typography noWrap variant="body2" color="text.secondary">
                    {pointsCount} points{visible ? '' : ' · hidden on map'}
                </Typography>
            </Box>
            <Tooltip title="Options" arrow>
                <IconButton
                    id={`se-wpt-group-menu-${group || 'waypoints'}`}
                    size="small"
                    sx={{ background: '#e9f1ff', color: '#237bff', '&:hover': { background: '#dbe8ff' } }}
                    onClick={(e) => setAnchor(e.currentTarget)}
                >
                    <MoreVert fontSize="small" />
                </IconButton>
            </Tooltip>
            <Menu anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)}>
                <MenuItem id={`se-wpt-group-visibility-${group || 'waypoints'}`} onClick={toggleVisible}>
                    <ListItemIcon>
                        {visible ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </ListItemIcon>
                    <ListItemText>{visible ? 'Hide on map' : 'Show on map'}</ListItemText>
                </MenuItem>
                <MenuItem onClick={deleteGroup} sx={{ color: 'error.main' }}>
                    <ListItemIcon>
                        <DeleteOutline fontSize="small" color="error" />
                    </ListItemIcon>
                    <ListItemText>Delete</ListItemText>
                </MenuItem>
            </Menu>
        </Box>
    );
}

function PoiRow({ ctx, point, pointsGroup }) {
    const { wpt, index } = point;
    const iconHTML = useMemo(
        () =>
            createPoiIcon({ point: wpt, ...resolveWptAppearance(wpt, { [wpt.category ?? '']: pointsGroup }) }).options
                .html,
        [wpt, pointsGroup]
    );
    const info = infoLine(wpt);

    function showPoint() {
        const lat = Number.parseFloat(wpt.lat);
        const lng = Number.parseFloat(wpt.lon);
        ctx.setSelectedWpt({ ...wpt, trackWpt: true, id: `fav:${lat}:${lng}` });
        ctx.setSelectedGpxFile((o) => ({ ...o, showPoint: { ...point, lat, lng, wptDetails: true } }));
    }

    function setHover(show) {
        const id = favoriteIdFromLatLng(wpt.lat, wpt.lon);
        ctx.setSelectedWptId((prev) => {
            if (show) {
                return {
                    id,
                    show: true,
                    type: OBJECT_TYPE_CLOUD_TRACK,
                    obj: { geometry: { coordinates: [Number(wpt.lon), Number(wpt.lat)] } },
                };
            }
            return prev?.id === id && prev?.type === OBJECT_TYPE_CLOUD_TRACK ? { ...prev, show: false } : prev;
        });
    }

    return (
        <MenuItem
            id={`se-wpt-row-${wpt.name}`}
            onClick={showPoint}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            sx={{ gap: 1.5, py: 1, borderBottom: '1px solid #f2f2f2' }}
        >
            <ListItemIcon className={styles.icon}>
                <div style={{ height: '30px' }} dangerouslySetInnerHTML={{ __html: iconHTML }} />
            </ListItemIcon>
            <ListItemText
                primary={wpt.name || 'Waypoint'}
                secondary={info || null}
                primaryTypographyProps={{ noWrap: true, fontSize: 14 }}
                secondaryTypographyProps={{ noWrap: true, fontSize: 12 }}
            />
            <IconButton
                size="small"
                aria-label="Delete waypoint"
                onClick={(e) => {
                    e.stopPropagation();
                    PointManager.deleteWpt(index, ctx);
                }}
            >
                <DeleteOutline fontSize="small" />
            </IconButton>
        </MenuItem>
    );
}

export default function PoiTab() {
    const ctx = useContext(AppContext);
    const debouncerTimer = useRef(null);
    const track = ctx.selectedGpxFile;

    const groups = useMemo(() => groupWpts(track?.wpts), [track?.name, track?.wpts, track?.wptChangedFlag]);
    const pointsGroups = getResolvedPointsGroups(track);

    if (isEmpty(groups)) {
        return <WaypointsTab />; // keeps the existing empty state and hint
    }

    function clearAll() {
        confirm({ ctx, text: 'Delete all waypoints?', callback: () => PointManager.deleteAllWpts(ctx) });
    }

    return (
        <Box id="se-waypoints-tab-content">
            {groups.map(({ name, points }) => {
                const visible = isWptGroupShown(pointsGroups, name);
                return (
                    <Box key={'poi-group-' + name}>
                        <PoiGroupHeader
                            ctx={ctx}
                            group={name}
                            visible={visible}
                            pointsCount={points.length}
                            debouncerTimer={debouncerTimer}
                        />
                        <Box sx={{ borderTop: '1px solid #f2f2f2' }}>
                            {points.map((p) => (
                                <PoiRow key={'poi' + p.index} ctx={ctx} point={p} pointsGroup={pointsGroups?.[name]} />
                            ))}
                        </Box>
                    </Box>
                );
            })}
            {ctx.createTrack && (
                <Box sx={{ px: 1, py: 1.5 }}>
                    <Button id="se-wpt-clear-all" size="small" color="error" onClick={clearAll}>
                        Clear all waypoints
                    </Button>
                </Box>
            )}
        </Box>
    );
}
