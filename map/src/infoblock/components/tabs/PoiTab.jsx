import React, { useContext, useMemo, useRef, useState } from 'react';
import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    ListItemIcon,
    ListItemText,
    MenuItem,
    Paper,
    TextField,
    Typography,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import AppContext, { OBJECT_TYPE_CLOUD_TRACK } from '../../../context/AppContext';
import PointManager from '../../../manager/PointManager';
import TracksManager, { getResolvedPointsGroups, isWptGroupShown } from '../../../manager/track/TracksManager';
import { updateGroupsVisibility } from '../../../manager/track/TrackAppearanceManager';
import { favoriteIdFromLatLng, getFavoriteMenuIconHtml, resolveWptAppearance } from '../../../manager/FavoritesManager';
import { stripHtml } from '../../../frame/components/editor/htmlUtils';
import ThreeDotsButton from '../../../frame/components/btns/ThreeDotsButton';
import ActionsMenu from '../../../menu/actions/ActionsMenu';
import ActionsMenuItems from '../../../frame/components/other/ActionsMenuItems';
import DividerWithMargin from '../../../frame/components/dividers/DividerWithMargin';
import ThickDivider from '../../../frame/components/dividers/ThickDivider';
import styles from '../../../menu/trackfavmenu.module.css';
import titleStyles from '../../../frame/components/titles/titles.module.css';
import emptyStyles from '../../../menu/errors/errors.module.css';
import dialogStyles from '../../../dialogs/dialog.module.css';
import itemStyles from '../../../frame/components/items/items.module.css';
import local from './routepoints.module.css';
import { ReactComponent as EditIcon } from '../../../assets/icons/ic_action_edit_outlined.svg';
import { ReactComponent as DeleteIcon } from '../../../assets/icons/ic_action_delete_outlined.svg';
import { ReactComponent as ShowIcon } from '../../../assets/icons/ic_action_show_outlined.svg';
import { ReactComponent as HideIcon } from '../../../assets/icons/ic_action_hide_outlined.svg';
import { ReactComponent as SortNameAscIcon } from '../../../assets/icons/ic_action_sort_by_name_ascending.svg';
import { ReactComponent as SortNameDescIcon } from '../../../assets/icons/ic_action_sort_by_name_descending.svg';
import { ReactComponent as SortDateIcon } from '../../../assets/icons/ic_action_sort_by_date.svg';
import { ReactComponent as SortNewIcon } from '../../../assets/icons/ic_action_sort_date_31.svg';
import { ReactComponent as SortOldIcon } from '../../../assets/icons/ic_action_sort_date_1.svg';
import { ReactComponent as AddGroupIcon } from '../../../assets/icons/ic_action_folder_add_outlined.svg';
import { ReactComponent as PoiIcon } from '../../../assets/icons/ic_action_favorite_add.svg';
import { ReactComponent as ChevronIcon } from '../../../assets/icons/ic_action_arrow_up.svg';
import { ReactComponent as FolderIcon } from '../../../assets/icons/ic_action_folder.svg';
import { ReactComponent as FolderHiddenIcon } from '../../../assets/icons/ic_action_folder_hidden.svg';
import MenuItemWithLines from '../../../menu/components/MenuItemWithLines';

// PROTOTYPE #3480: POI tab laid out like iOS PlanRoutePoiViewController.
// - a header per waypoint group: name, "N points", ⋮ menu: Rename, Sort (iOS), Show on map / Hide from map (web),
//   Delete (iOS). iOS "Change appearance" is left out: Plan route on web has no group appearance editor.
// - rows: icon, name, one info line; ⋮ menu Edit / Delete (the iOS long press menu)
// - "Add new group" (iOS: in the empty state; here also below the groups), empty state "Add Points"
// Strings from iOS/Android; web: keys are copies of iOS/Android strings missing in the web translations.

const SORTS = {
    lastModified: { label: 'sort_last_modified', icon: <SortDateIcon /> },
    nameAsc: { label: 'sort_name_ascending', icon: <SortNameAscIcon /> },
    nameDesc: { label: 'sort_name_descending', icon: <SortNameDescIcon /> },
    newest: { label: 'sort_date_ascending', icon: <SortNewIcon /> },
    oldest: { label: 'sort_date_descending', icon: <SortOldIcon /> },
};
const DEFAULT_SORT = 'nameAsc';

const az = (a, b) => (a ?? '').localeCompare(b ?? '');

function sortPoints(points, sort) {
    const time = (p) => Number(p.wpt.time) || 0;
    const list = [...points];
    switch (sort) {
        case 'nameDesc':
            return list.sort((a, b) => az(b.wpt.name, a.wpt.name));
        case 'newest':
        case 'lastModified':
            return list.sort((a, b) => time(b) - time(a));
        case 'oldest':
            return list.sort((a, b) => time(a) - time(b));
        default:
            return list.sort((a, b) => az(a.wpt.name, b.wpt.name));
    }
}

// groups of the waypoints, plus empty groups that exist only in pointsGroups
function groupWpts(wpts, pointsGroups) {
    const groups = {};
    Object.keys(pointsGroups ?? {}).forEach((name) => (groups[name] = []));
    (wpts || []).forEach((wpt, index) => {
        if (wpt.lat == null || wpt.lon == null || Number.isNaN(wpt.lat) || Number.isNaN(wpt.lon)) {
            return;
        }
        const g = wpt.category ?? '';
        (groups[g] = groups[g] || []).push({ wpt, index });
    });
    return Object.keys(groups)
        .sort(az)
        .map((name) => ({ name, points: groups[name] }));
}

function infoLine(wpt) {
    const date = wpt.time > 0 ? new Date(wpt.time).toLocaleDateString() : '';
    return [wpt.address, stripHtml(wpt.desc)?.replace(/\n/g, ' '), date].filter(Boolean).join(' · ');
}

function changeTrack(ctx, fn) {
    ctx.setSelectedGpxFile((track) => ({
        ...fn(track),
        updateLayers: true,
        wptChangedFlag: (track.wptChangedFlag || 0) + 1,
    }));
    TracksManager.updateState(ctx);
}

// pointsGroups may live on the track and in track.info
function withGroups(track, fn) {
    const res = { ...track, pointsGroups: fn({ ...(track.pointsGroups || {}) }) };
    if (track.info?.pointsGroups) {
        res.info = { ...track.info, pointsGroups: fn({ ...track.info.pointsGroups }) };
    }
    return res;
}

// iOS alerts "Rename" / "Add new group": one text field, Cancel and Apply / Add
function NameDialog({ id, title, label, initial = '', submitText, exists, onSubmit, onClose }) {
    const { t } = useTranslation();
    const [name, setName] = useState(initial);
    const trimmed = name.trim();
    const valid = trimmed.length > 0 && (trimmed === initial || !exists(trimmed));

    function submit() {
        if (valid) {
            onSubmit(trimmed);
            onClose();
        }
    }

    return (
        <Dialog id={id} open={true} onClose={onClose} onClick={(e) => e.stopPropagation()}>
            <DialogTitle className={dialogStyles.title}>{title}</DialogTitle>
            <DialogContent className={dialogStyles.content}>
                <TextField
                    autoFocus
                    fullWidth
                    variant="filled"
                    id={`${id}-input`}
                    label={label}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && submit()}
                />
            </DialogContent>
            <DialogActions>
                <Button className={dialogStyles.button} onClick={onClose}>
                    {t('shared_string_cancel')}
                </Button>
                <Button id={`${id}-submit`} className={dialogStyles.button} disabled={!valid} onClick={submit}>
                    {submitText}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

// new-style confirmation, as DeleteLocalTrackDialog
function ConfirmDialog({ id, title, text, okText, onOk, onClose }) {
    const { t } = useTranslation();
    return (
        <Dialog id={id} open={true} onClose={onClose} onClick={(e) => e.stopPropagation()}>
            <DialogTitle className={dialogStyles.title}>{title}</DialogTitle>
            {text && <DialogContent className={dialogStyles.content}>{text}</DialogContent>}
            <DialogActions>
                <Button className={dialogStyles.button} onClick={onClose}>
                    {t('shared_string_cancel')}
                </Button>
                <Button
                    id={`${id}-submit`}
                    className={dialogStyles.button}
                    onClick={() => {
                        onClose();
                        onOk();
                    }}
                >
                    {okText}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default function PoiTab() {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();
    const debouncerTimer = useRef(null);
    const anchors = useRef({});
    const track = ctx.selectedGpxFile;
    const pointsGroups = getResolvedPointsGroups(track);

    const [menu, setMenu] = useState(null); // { id, kind: 'group'|'wpt', group?, point?, page? }
    const [sorts, setSorts] = useState({}); // as iOS: the sort lives only in the view
    const [dialog, setDialog] = useState(null); // rename | add | deleteGroup | clearAll

    const groups = useMemo(
        () => groupWpts(track?.wpts, pointsGroups),
        [track?.name, track?.wpts, track?.wptChangedFlag, pointsGroups]
    );
    const groupExists = (name) => groups.some((g) => g.name === name);
    const editable = !!ctx.createTrack;

    function anchor(id) {
        if (!anchors.current[id]) {
            anchors.current[id] = { current: null };
        }
        return anchors.current[id];
    }

    const groupTitle = (name) => name || t('web:waypoints');
    const pointsCount = (n) => `${n} ${t('shared_string_gpx_points').toLowerCase()}`;

    // ---------- actions ----------

    function renameGroup(oldName, newName) {
        changeTrack(ctx, (tr) =>
            withGroups(
                {
                    ...tr,
                    wpts: (tr.wpts || []).map((w) =>
                        (w.category ?? '') === oldName ? { ...w, category: newName } : w
                    ),
                },
                (pg) => {
                    if (pg[oldName]) {
                        pg[newName] = { ...pg[oldName], name: newName };
                        delete pg[oldName];
                    }
                    return pg;
                }
            )
        );
        setSorts((p) => ({ ...p, [newName]: p[oldName] }));
    }

    function addGroup(name) {
        changeTrack(ctx, (tr) => withGroups(tr, (pg) => ({ ...pg, [name]: { name, points: [] } })));
    }

    function deleteGroup(name) {
        changeTrack(ctx, (tr) =>
            withGroups({ ...tr, wpts: (tr.wpts || []).filter((w) => (w.category ?? '') !== name) }, (pg) => {
                delete pg[name];
                return pg;
            })
        );
    }

    function showPoint({ wpt }) {
        const lat = Number.parseFloat(wpt.lat);
        const lng = Number.parseFloat(wpt.lon);
        ctx.setSelectedWpt({ ...wpt, trackWpt: true, id: `fav:${lat}:${lng}` });
        ctx.setSelectedGpxFile((o) => ({ ...o, showPoint: { ...wpt, lat, lng, wptDetails: true } }));
    }

    function editPoint({ wpt }) {
        ctx.setAddFavorite({
            editWpt: { ...wpt, trackWpt: true, lat: Number(wpt.lat), lon: Number(wpt.lon) },
            editTrack: true,
            openKey: Date.now(),
        });
    }

    function setHover(wpt, show) {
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

    // ---------- menus ----------

    function menuItems() {
        const run = (fn) => () => {
            setMenu(null);
            fn();
        };
        if (menu.kind === 'wpt') {
            return [
                {
                    id: 'se-wpt-edit',
                    icon: <EditIcon />,
                    label: t('shared_string_edit'),
                    onClick: run(() => editPoint(menu.point)),
                },
                {
                    id: 'se-wpt-delete',
                    icon: <DeleteIcon />,
                    label: t('shared_string_delete'),
                    onClick: run(() => PointManager.deleteWpt(menu.point.index, ctx)),
                    dividerBefore: true,
                },
            ];
        }
        const { name, count } = menu.group;
        const sort = sorts[name] ?? DEFAULT_SORT;
        if (menu.page === 'sort') {
            // iOS "Sort" submenu
            return Object.entries(SORTS).map(([key, s]) => ({
                id: `se-wpt-group-sort-${key}`,
                icon: s.icon,
                label: t(s.label),
                selected: key === sort,
                onClick: run(() => setSorts((p) => ({ ...p, [name]: key }))),
            }));
        }
        const visible = isWptGroupShown(pointsGroups, name);
        return [
            editable && {
                id: 'se-wpt-group-rename',
                icon: <EditIcon />,
                label: t('shared_string_rename'),
                onClick: run(() => setDialog({ kind: 'rename', group: name })),
            },
            {
                id: 'se-wpt-group-sort',
                icon: SORTS[sort].icon,
                label: t('web:shared_string_sort'),
                onClick: () => setMenu({ ...menu, page: 'sort' }),
            },
            {
                id: `se-wpt-group-visibility-${name || 'waypoints'}`,
                icon: visible ? <HideIcon /> : <ShowIcon />,
                label: visible ? t('web:hide_from_map') : t('shared_string_show_on_map'),
                onClick: run(() => updateGroupsVisibility(ctx, [name], visible, debouncerTimer)),
            },
            editable && {
                id: 'se-wpt-group-delete',
                icon: <DeleteIcon />,
                label: t('shared_string_delete'),
                onClick: run(() => setDialog({ kind: 'deleteGroup', group: name, count })),
                dividerBefore: true,
            },
        ].filter(Boolean);
    }

    function menuButton(id, data) {
        return (
            <ThreeDotsButton
                name={'poi_menu_' + id}
                tip={'shared_string_menu'}
                id={id}
                setOpenActions={() => setMenu({ ...data, id })}
                anchorEl={anchor(id)}
            />
        );
    }

    // ---------- rows ----------

    function renderGroupHeader({ name, points }, gi) {
        const visible = isWptGroupShown(pointsGroups, name);
        const key = name || 'waypoints';
        return (
            <>
                {gi > 0 && <ThickDivider />}
                {/* drawn as a folder row of the Favorites menu (FavoriteGroup) */}
                <MenuItem id={`se-wpt-group-header-${key}`} className={styles.group} disableRipple>
                    <ListItemIcon className={styles.icon}>
                        {visible ? (
                            <FolderIcon style={{ fill: pointsGroups?.[name]?.color }} />
                        ) : (
                            <FolderHiddenIcon id={`se-wpt-group-hidden-${key}`} />
                        )}
                    </ListItemIcon>
                    <ListItemText>
                        <MenuItemWithLines name={groupTitle(name)} maxLines={2} />
                        <Typography variant="body2" className={styles.groupInfo} noWrap>
                            {pointsCount(points.length)}
                        </Typography>
                    </ListItemText>
                    {menuButton(`se-wpt-group-menu-${key}`, { kind: 'group', group: { name, count: points.length } })}
                </MenuItem>
                <DividerWithMargin margin={'64px'} />
            </>
        );
    }

    function renderRow(point, last) {
        const { wpt, index } = point;
        const category = wpt.category ?? '';
        // drawn as in the Favorites list (FavoriteItem): no shadow, list size
        const iconHTML = getFavoriteMenuIconHtml({
            wpt,
            ...resolveWptAppearance(wpt, { [category]: pointsGroups?.[category] }),
        });
        const info = infoLine(wpt);
        return (
            <React.Fragment key={'poi' + index}>
                <MenuItem
                    id={`se-wpt-row-${wpt.name}`}
                    className={styles.item}
                    onClick={() => showPoint(point)}
                    onMouseEnter={() => setHover(wpt, true)}
                    onMouseLeave={() => setHover(wpt, false)}
                >
                    <ListItemIcon className={styles.icon}>
                        <div style={{ height: '30px' }} dangerouslySetInnerHTML={{ __html: iconHTML }} />
                    </ListItemIcon>
                    <ListItemText>
                        <Typography variant="inherit" noWrap>
                            {wpt.name}
                        </Typography>
                        {info && (
                            <Typography variant="body2" className={styles.groupInfo} noWrap>
                                {info}
                            </Typography>
                        )}
                    </ListItemText>
                    {editable && menuButton(`se-wpt-menu-${index}`, { kind: 'wpt', point })}
                </MenuItem>
                {!last && <DividerWithMargin margin={'64px'} />}
            </React.Fragment>
        );
    }

    function renderAddGroup() {
        return (
            <MenuItem id="se-wpt-add-group" className={styles.item} onClick={() => setDialog({ kind: 'add' })}>
                <ListItemIcon className={`${styles.icon} ${local.action}`}>
                    <AddGroupIcon />
                </ListItemIcon>
                <ListItemText>
                    <Typography variant="inherit" className={local.action} noWrap>
                        {t('web:fav_add_new_group')}
                    </Typography>
                </ListItemText>
                <ChevronIcon className={itemStyles.sectionRowChevron} />
            </MenuItem>
        );
    }

    function renderClearAll() {
        return (
            <MenuItem id="se-wpt-clear-all" className={styles.item} onClick={() => setDialog({ kind: 'clearAll' })}>
                <ListItemIcon className={styles.icon}>
                    <DeleteIcon />
                </ListItemIcon>
                <ListItemText>
                    <Typography variant="inherit" noWrap>
                        {t('web:delete_waypoints')}
                    </Typography>
                </ListItemText>
            </MenuItem>
        );
    }

    return (
        <Box id="se-waypoints-tab-content" className={local.list}>
            {groups.length === 0 && (
                <Box className={emptyStyles.block} id="se-wpt-empty">
                    <PoiIcon className={emptyStyles.icon} />
                    <Box className={emptyStyles.info}>
                        <Typography className={emptyStyles.title}>{t('web:add_points')}</Typography>
                        <Typography className={emptyStyles.text}>{t('web:add_points_description')}</Typography>
                    </Box>
                </Box>
            )}
            {groups.map((g, gi) => (
                <Box key={'poi-group-' + g.name}>
                    {renderGroupHeader(g, gi)}
                    {sortPoints(g.points, sorts[g.name] ?? DEFAULT_SORT).map((p, i, list) =>
                        renderRow(p, i === list.length - 1)
                    )}
                </Box>
            ))}
            {editable && (
                <>
                    <ThickDivider />
                    {renderAddGroup()}
                    {groups.some((g) => g.points.length > 0) && (
                        <>
                            <Divider />
                            {renderClearAll()}
                        </>
                    )}
                </>
            )}

            {menu && (
                <ActionsMenu
                    open={true}
                    setOpen={(open) => !open && setMenu(null)}
                    anchorEl={anchor(menu.id)}
                    actions={
                        <Paper id="se-wpt-actions" className={styles.actions}>
                            <ActionsMenuItems items={menuItems()} />
                        </Paper>
                    }
                />
            )}
            {dialog?.kind === 'rename' && (
                <NameDialog
                    id="se-wpt-group-rename-dialog"
                    title={t('shared_string_rename')}
                    label={t('web:enter_new_name')}
                    initial={dialog.group}
                    submitText={t('shared_string_apply')}
                    exists={groupExists}
                    onSubmit={(name) => renameGroup(dialog.group, name)}
                    onClose={() => setDialog(null)}
                />
            )}
            {dialog?.kind === 'add' && (
                <NameDialog
                    id="se-wpt-group-add-dialog"
                    title={t('web:fav_add_new_group')}
                    label={t('web:shared_string_new_name')}
                    submitText={t('shared_string_add')}
                    exists={groupExists}
                    onSubmit={addGroup}
                    onClose={() => setDialog(null)}
                />
            )}
            {dialog?.kind === 'deleteGroup' && (
                <ConfirmDialog
                    id="se-wpt-group-delete-dialog"
                    title={t('shared_string_delete')}
                    text={t('web:favorite_confirm_delete_group', {
                        name: groupTitle(dialog.group),
                        count: dialog.count,
                    })}
                    okText={t('shared_string_delete')}
                    onOk={() => deleteGroup(dialog.group)}
                    onClose={() => setDialog(null)}
                />
            )}
            {dialog?.kind === 'clearAll' && (
                <ConfirmDialog
                    id="se-wpt-clear-all-dialog"
                    title={t('web:delete_waypoints')}
                    okText={t('shared_string_delete')}
                    onOk={() => PointManager.deleteAllWpts(ctx)}
                    onClose={() => setDialog(null)}
                />
            )}
        </Box>
    );
}
