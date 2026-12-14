import { useContext, useRef, useState } from 'react';
import AppContext from '../../context/AppContext';
import { ListItemIcon, ListItemText, MenuItem, Paper, Tooltip, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useWindowSize } from '../../util/hooks/useWindowSize';
import TrackInfo from '../tracks/TrackInfo';
import { startEdit, updateLocalTrack, updateTrackInfoBlock } from './PlanRouteMenu';
import { getTrackInfoText } from '../tracks/CloudTrackItem';
import MenuItemWithLines from '../components/MenuItemWithLines';
import ThreeDotsButton from '../../frame/components/btns/ThreeDotsButton';
import ActionsMenu from '../actions/ActionsMenu';
import ActionsMenuItems from '../../frame/components/other/ActionsMenuItems';
import DividerWithMargin from '../../frame/components/dividers/DividerWithMargin';
import RenameDialog from '../../dialogs/tracks/RenameDialog';
import DeleteLocalTrackDialog from '../../dialogs/tracks/DeleteLocalTrackDialog';
import { ReactComponent as TrackIcon } from '../../assets/icons/ic_action_polygom_dark.svg';
import { ReactComponent as EditIcon } from '../../assets/icons/ic_action_edit_track.svg';
import { ReactComponent as HideIcon } from '../../assets/icons/ic_action_hide_outlined.svg';
import { ReactComponent as RenameIcon } from '../../assets/icons/ic_action_edit_outlined.svg';
import { ReactComponent as DeleteIcon } from '../../assets/icons/ic_action_delete_outlined.svg';
import styles from '../trackfavmenu.module.css';

export default function LocalTrackItem({ track }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();
    const [, , mobile] = useWindowSize();
    const anchorEl = useRef(null);
    const [openActions, setOpenActions] = useState(false);
    const [openRename, setOpenRename] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);

    const info = getTrackInfoText(track, ctx.unitsSettings, t);

    function openTrack() {
        setOpenActions(false);
        startEdit(ctx);
        updateLocalTrack(track, ctx);
        updateTrackInfoBlock(ctx);
        ctx.setSelectedLocalTrackObj({ ...track });
    }

    function hideTrack() {
        setOpenActions(false);
        track.selected = false;
        ctx.setLocalTracks([...ctx.localTracks]);
    }

    function renameTrack() {
        setOpenActions(false);
        setOpenRename(true);
    }

    function deleteTrack() {
        setOpenActions(false);
        setOpenDelete(true);
    }

    const actions = [
        { id: 'se-plan-route-edit-track', icon: <EditIcon />, label: t('shared_string_edit'), onClick: openTrack },
        track.selected && {
            id: 'se-plan-route-hide-track',
            icon: <HideIcon />,
            label: t('web:hide_track'),
            onClick: hideTrack,
            dividerBefore: true,
        },
        {
            id: 'se-plan-route-rename-track',
            icon: <RenameIcon />,
            label: t('shared_string_rename'),
            onClick: renameTrack,
            dividerBefore: true,
        },
        {
            id: 'se-plan-route-delete-track',
            icon: <DeleteIcon />,
            label: t('shared_string_delete'),
            onClick: deleteTrack,
            dividerBefore: true,
        },
    ].filter(Boolean);

    return (
        <>
            <Tooltip
                title={<TrackInfo file={track} />}
                arrow
                placement={mobile ? 'bottom' : 'right'}
                disableInteractive
            >
                <MenuItem className={styles.item} id={'se-local-track-' + track.name} onClick={openTrack}>
                    <ListItemIcon className={track.selected ? styles.visibleIcon : styles.icon}>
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
            <DividerWithMargin margin={'64px'} />
            <ActionsMenu
                open={openActions}
                setOpen={setOpenActions}
                anchorEl={anchorEl}
                actions={
                    <Paper id="se-plan-route-track-actions" className={styles.actions}>
                        <ActionsMenuItems items={actions} />
                    </Paper>
                }
            />
            {openRename && <RenameDialog setOpenDialog={setOpenRename} track={track} isLocalTrack={true} />}
            {openDelete && <DeleteLocalTrackDialog setOpenDialog={setOpenDelete} track={track} />}
        </>
    );
}
