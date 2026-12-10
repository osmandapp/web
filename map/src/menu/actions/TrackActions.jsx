import React, { forwardRef, useContext, useState } from 'react';
import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogTitle,
    Divider,
    ListItemIcon,
    ListItemText,
    MenuItem,
    Paper,
    Typography,
} from '@mui/material';
import dialogStyles from '../../dialogs/dialog.module.css';
import PointManager from '../../manager/PointManager';
import styles from '../trackfavmenu.module.css';
import { ReactComponent as DownloadIcon } from '../../assets/icons/ic_action_gsave_dark.svg';
import { ReactComponent as DeleteIcon } from '../../assets/icons/ic_action_delete_outlined.svg';
import { ReactComponent as RenameIcon } from '../../assets/icons/ic_action_edit_outlined.svg';
import { ReactComponent as DuplicateIcon } from '../../assets/icons/ic_action_copy.svg';
import { ReactComponent as ShareIcon } from '../../assets/icons/ic_group.svg';
import DeleteTrackDialog from '../../dialogs/tracks/DeleteTrackDialog';
import TracksManager, { DEFAULT_GROUP_NAME, GPX_FILE_EXT } from '../../manager/track/TracksManager';
import RenameDialog from '../../dialogs/tracks/RenameDialog';
import DownloadTrackDialog from '../../dialogs/tracks/DownloadTrackDialog';
import AppContext, { isLocalTrack, isTravelTrack } from '../../context/AppContext';
import { createTrackFreeName, duplicateTrack, refreshGlobalFiles } from '../../manager/track/SaveTrackManager';
import { useTranslation } from 'react-i18next';
import { getShareFileInfo, saveSharedFileToCloud } from '../../manager/ShareManager';
import MakeTrackVisibleAction from './components/MakeTrackVisibleAction';
import { SHARE_TYPE } from '../share/shareConstants';

const MAKE_VISIBLE = 'makeVisible';
const RENAME = 'rename';
const DUPLICATE = 'duplicate';
const SHARE = 'share';
const DOWNLOAD = 'download';
const DELETE = 'delete';

const TRACK_TYPES = {
    LOCAL: 'local',
    CLOUD: 'cloud',
    SHARE: 'share',
    TRAVEL: 'travel',
};

const LOCAL_ACTIONS = [RENAME, DELETE];
const CLOUD_ACTIONS = [MAKE_VISIBLE, RENAME, DUPLICATE, SHARE, DOWNLOAD, DELETE];
const SHARE_ACTIONS = [MAKE_VISIBLE, DUPLICATE, DOWNLOAD, DELETE];
const TRAVEL_ACTIONS = [DOWNLOAD];

const TRACK_ACTION_LISTS = {
    [TRACK_TYPES.LOCAL]: LOCAL_ACTIONS,
    [TRACK_TYPES.CLOUD]: CLOUD_ACTIONS,
    [TRACK_TYPES.SHARE]: SHARE_ACTIONS,
    [TRACK_TYPES.TRAVEL]: TRAVEL_ACTIONS,
};

function getTrackType(smartf, ctx) {
    if (smartf?.type === SHARE_TYPE) return TRACK_TYPES.SHARE;
    if (isLocalTrack(ctx)) return TRACK_TYPES.LOCAL;
    if (isTravelTrack(ctx)) return TRACK_TYPES.TRAVEL;
    return TRACK_TYPES.CLOUD;
}

const TrackActions = forwardRef(({ track, setDisplayTrack, setOpenActions, smartf = null }, ref) => {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();

    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [openRenameDialog, setOpenRenameDialog] = useState(false);
    const [openDownloadDialog, setOpenDownloadDialog] = useState(false);
    const [openClearDialog, setOpenClearDialog] = useState(false);

    const trackType = getTrackType(smartf, ctx);
    const actionList = TRACK_ACTION_LISTS[trackType];
    const isShared = trackType === TRACK_TYPES.SHARE;
    const isTravel = trackType === TRACK_TYPES.TRAVEL;

    async function createDuplicateTrack() {
        const parts = track.name.split('/');
        const newName = parts.pop();
        if (isShared) {
            const fileName = createTrackFreeName(
                TracksManager.prepareName(newName),
                ctx.tracksGroups,
                null,
                DEFAULT_GROUP_NAME
            );
            const saved = await saveSharedFileToCloud(track, fileName + GPX_FILE_EXT);
            if (saved) await refreshGlobalFiles({ ctx });
        } else {
            await duplicateTrack(track.name, parts.join('/'), TracksManager.prepareName(newName), ctx).then();
        }
        setOpenActions?.(false);
    }

    const actionHandlers = {
        [MAKE_VISIBLE]: () => (
            <MakeTrackVisibleAction
                ctx={ctx}
                track={track}
                setDisplayTrack={setDisplayTrack}
                setOpenActions={setOpenActions}
                smartf={smartf}
            />
        ),
        [RENAME]: () => (
            <MenuItem
                id={`se-rename-${trackType}-track`}
                className={styles.action}
                onClick={() => setOpenRenameDialog(true)}
            >
                <ListItemIcon className={styles.iconAction}>
                    <RenameIcon />
                </ListItemIcon>
                <ListItemText>
                    <Typography variant="inherit" className={styles.actionName} noWrap>
                        {t('shared_string_rename')}
                    </Typography>
                </ListItemText>
            </MenuItem>
        ),
        [DUPLICATE]: () => (
            <MenuItem
                id={`se-duplicate-${trackType}-track`}
                className={styles.action}
                onClick={() => createDuplicateTrack()}
            >
                <ListItemIcon className={styles.iconAction}>
                    <DuplicateIcon />
                </ListItemIcon>
                <ListItemText>
                    <Typography variant="inherit" className={styles.actionName} noWrap>
                        {t('shared_string_duplicate')}
                    </Typography>
                </ListItemText>
            </MenuItem>
        ),
        [SHARE]: () => (
            <MenuItem
                id="se-share-track"
                className={styles.action}
                onClick={() => getShareFileInfo({ file: track, ctx })}
            >
                <ListItemIcon className={styles.iconAction}>
                    <ShareIcon />
                </ListItemIcon>
                <ListItemText>
                    <Typography variant="inherit" className={styles.actionName} noWrap>
                        {t('shared_string_share')}
                    </Typography>
                </ListItemText>
            </MenuItem>
        ),
        [DOWNLOAD]: () => (
            <MenuItem className={styles.action} onClick={() => setOpenDownloadDialog(true)}>
                <ListItemIcon className={styles.iconAction}>
                    <DownloadIcon />
                </ListItemIcon>
                <ListItemText>
                    <Typography variant="inherit" className={styles.actionName} noWrap>
                        {t('shared_string_download')}
                    </Typography>
                </ListItemText>
            </MenuItem>
        ),
        [DELETE]: () => (
            <MenuItem
                id={`se-delete-${trackType}-track`}
                className={styles.action}
                onClick={() => setOpenDeleteDialog(true)}
            >
                <ListItemIcon className={styles.iconAction}>
                    <DeleteIcon />
                </ListItemIcon>
                <ListItemText>
                    <Typography variant="inherit" className={styles.actionName} noWrap>
                        {isShared ? t('shared_string_remove') : t('shared_string_delete')}
                    </Typography>
                </ListItemText>
            </MenuItem>
        ),
    };

    return (
        <>
            <Box ref={ref}>
                <Paper id="se-track-actions" className={styles.actions}>
                    {actionList.map((actionId, index) => (
                        <React.Fragment key={actionId}>
                            {index > 0 && <Divider className={styles.dividerActions} />}
                            {actionHandlers[actionId]?.()}
                        </React.Fragment>
                    ))}
                    {trackType === TRACK_TYPES.LOCAL && ctx.selectedGpxFile?.points?.length > 0 && (
                        // PROTOTYPE #3480: iOS keeps "Clear all points" in the Plan Route options menu
                        <>
                            <Divider className={styles.dividerActions} />
                            <MenuItem
                                id="se-track-points-clear"
                                className={styles.action}
                                onClick={() => setOpenClearDialog(true)}
                            >
                                <ListItemIcon className={styles.iconAction}>
                                    <DeleteIcon />
                                </ListItemIcon>
                                <ListItemText>
                                    <Typography variant="inherit" className={styles.actionName} noWrap>
                                        {t('distance_measurement_clear_route')}
                                    </Typography>
                                </ListItemText>
                            </MenuItem>
                        </>
                    )}
                </Paper>
            </Box>
            {openClearDialog && (
                <Dialog id="se-clear-route-points-dialog" open onClose={() => setOpenClearDialog(false)}>
                    <DialogTitle className={dialogStyles.title}>{t('distance_measurement_clear_route')}</DialogTitle>
                    <DialogActions>
                        <Button className={dialogStyles.button} onClick={() => setOpenClearDialog(false)}>
                            {t('shared_string_cancel')}
                        </Button>
                        <Button
                            id="se-clear-route-points-submit"
                            className={dialogStyles.button}
                            onClick={() => {
                                setOpenClearDialog(false);
                                setOpenActions?.(false);
                                PointManager.deleteAllPoints(ctx);
                            }}
                        >
                            {t('shared_string_clear')}
                        </Button>
                    </DialogActions>
                </Dialog>
            )}
            {openDeleteDialog && (
                <DeleteTrackDialog
                    dialogOpen={openDeleteDialog}
                    setDialogOpen={setOpenDeleteDialog}
                    file={trackType === TRACK_TYPES.LOCAL ? null : track}
                    setOpenActions={setOpenActions}
                    shared={isShared}
                />
            )}
            {openRenameDialog && (
                <RenameDialog
                    setOpenDialog={setOpenRenameDialog}
                    track={track}
                    setOpenActions={setOpenActions}
                    isLocalTrack={trackType === TRACK_TYPES.LOCAL}
                />
            )}
            {openDownloadDialog && (
                <DownloadTrackDialog
                    dialogOpen={openDownloadDialog}
                    setDialogOpen={setOpenDownloadDialog}
                    track={isTravel ? undefined : track}
                    sharedFile={isShared}
                    setOpenActions={setOpenActions}
                />
            )}
        </>
    );
});

TrackActions.displayName = 'TrackActions';
export default TrackActions;
