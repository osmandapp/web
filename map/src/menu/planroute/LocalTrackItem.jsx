import { useContext, useRef, useState } from 'react';
import AppContext, { isLocalTrack } from '../../context/AppContext';
import { Divider, ListItemIcon, ListItemText, MenuItem, Paper, Tooltip, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useWindowSize } from '../../util/hooks/useWindowSize';
import TrackInfo from '../tracks/TrackInfo';
import { openTrackPreview, startEdit, updateLocalTrack, updateTrackInfoBlock } from './PlanRouteMenu';
import { getTrackInfoText } from '../tracks/CloudTrackItem';
import MenuItemWithLines from '../components/MenuItemWithLines';
import ThreeDotsButton from '../../frame/components/btns/ThreeDotsButton';
import ActionsMenu from '../actions/ActionsMenu';
import DividerWithMargin from '../../frame/components/dividers/DividerWithMargin';
import RenameDialog from '../../dialogs/tracks/RenameDialog';
import DeleteLocalTrackDialog from '../../dialogs/tracks/DeleteLocalTrackDialog';
import { ReactComponent as TrackIcon } from '../../assets/icons/ic_action_polygom_dark.svg';
import { ReactComponent as OpenIcon } from '../../assets/icons/ic_show_on_map_outlined.svg';
import { ReactComponent as EditIcon } from '../../assets/icons/ic_action_edit_track.svg';
import { ReactComponent as RenameIcon } from '../../assets/icons/ic_action_edit_outlined.svg';
import { ReactComponent as DeleteIcon } from '../../assets/icons/ic_action_delete_outlined.svg';
import styles from '../trackfavmenu.module.css';

// A local track row built like CloudTrackItem in the Tracks menu (track icon, name, track info, ⋮ actions).
// A click opens the track (preview); ⋮ has Open, Edit (the editor), Rename, Delete.
export default function LocalTrackItem({ track, isLastItem }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();
    const [, , mobile] = useWindowSize();
    const anchorEl = useRef(null);
    const [openActions, setOpenActions] = useState(false);
    const [openRename, setOpenRename] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);

    const index = ctx.localTracks.findIndex((t) => t?.name === track.name);
    const ref = ctx.localTracks[index];
    if (!ref) {
        return null;
    }

    const editing = !!(ctx.createTrack?.enable && ctx.selectedGpxFile?.name === track.name && isLocalTrack(ctx));
    const info = [getTrackInfoText(track, ctx.unitsSettings, t), editing ? t('web:local_track_editing') : '']
        .filter(Boolean)
        .join(' · ');

    function openPreview() {
        setOpenActions(false);
        const previewing = !ctx.createTrack?.enable && ctx.selectedGpxFile?.name === track.name && isLocalTrack(ctx);
        if (!previewing) {
            openTrackPreview(ctx, ref, track);
        }
    }

    function openTrack() {
        setOpenActions(false);
        if (!editing) {
            startEdit(ctx);
            updateLocalTrack(ref, ctx);
            updateTrackInfoBlock(ctx);
            ctx.setSelectedLocalTrackObj({ ...track });
        }
    }

    function deleteTrack() {
        setOpenActions(false);
        setOpenDelete(true);
    }

    const action = (id, Icon, name, onClick) => (
        <MenuItem id={id} className={styles.action} onClick={onClick}>
            <ListItemIcon className={styles.iconAction}>
                <Icon />
            </ListItemIcon>
            <ListItemText>
                <Typography variant="inherit" className={styles.actionName} noWrap>
                    {name}
                </Typography>
            </ListItemText>
        </MenuItem>
    );

    return (
        <>
            <Tooltip
                title={<TrackInfo file={track} />}
                arrow
                placement={mobile ? 'bottom' : 'right'}
                disableInteractive
            >
                <MenuItem className={styles.item} id={'se-local-track-' + track.name} onClick={openPreview}>
                    <ListItemIcon className={editing ? styles.visibleIcon : styles.icon}>
                        <TrackIcon />
                    </ListItemIcon>
                    <ListItemText>
                        <MenuItemWithLines name={track.name} maxLines={2} />
                        <Typography component="div" variant="body2" className={styles.groupInfo} noWrap>
                            {info}
                        </Typography>
                    </ListItemText>
                    <ThreeDotsButton
                        name={'action_menu_track'}
                        tip={'shared_string_menu'}
                        id={`se-plan-route-track-menu-${track.name}`}
                        setOpenActions={setOpenActions}
                        anchorEl={anchorEl}
                    />
                </MenuItem>
            </Tooltip>
            {!isLastItem && <DividerWithMargin margin={'64px'} />}
            <ActionsMenu
                open={openActions}
                setOpen={setOpenActions}
                anchorEl={anchorEl}
                actions={
                    <Paper id="se-plan-route-track-actions" className={styles.actions}>
                        {action('se-plan-route-open-track', OpenIcon, t('web:shared_string_open'), openPreview)}
                        <Divider className={styles.dividerActions} />
                        {action('se-plan-route-edit-track', EditIcon, t('shared_string_edit'), openTrack)}
                        <Divider className={styles.dividerActions} />
                        {action('se-plan-route-rename-track', RenameIcon, t('shared_string_rename'), () => {
                            setOpenActions(false);
                            setOpenRename(true);
                        })}
                        <Divider className={styles.dividerActions} />
                        {action('se-plan-route-delete-track', DeleteIcon, t('shared_string_delete'), deleteTrack)}
                    </Paper>
                }
            />
            {openRename && <RenameDialog setOpenDialog={setOpenRename} track={track} isLocalTrack={true} />}
            {openDelete && <DeleteLocalTrackDialog setOpenDialog={setOpenDelete} track={track} index={index} />}
        </>
    );
}
