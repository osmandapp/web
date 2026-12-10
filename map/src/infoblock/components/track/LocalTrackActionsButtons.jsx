import React, { useContext, useState } from 'react';
import { Box, IconButton, Tooltip } from '@mui/material';
import { useTranslation } from 'react-i18next';
import styles from '../../infoblock.module.css';
import BlueBtn from '../../../frame/components/btns/BlueBtn';
import headerStyles from '../../../menu/trackfavmenu.module.css';
import AppContext from '../../../context/AppContext';
import DownloadTrackDialog from '../../../dialogs/tracks/DownloadTrackDialog';
import { ReactComponent as CloudIcon } from '../../../assets/icons/ic_action_cloud.svg';
import { ReactComponent as DownloadIcon } from '../../../assets/icons/ic_action_gsave_dark.svg';
import LoginContext from '../../../context/LoginContext';
import UnavailableActionAlert from '../../../menu/errors/UnavailableActionAlert';
import { isEmptyTrack } from '../../../manager/track/TracksManager';
import { startEdit, updateTrackInfoBlock } from '../../../menu/planroute/PlanRouteMenu';
import { ReactComponent as AppearanceIcon } from '../../../assets/icons/ic_action_appearance.svg';
import { ReactComponent as EditIcon } from '../../../assets/icons/ic_action_edit_track.svg';

export default function LocalTrackActionsButtons({ track, inHeader = false }) {
    const ctx = useContext(AppContext);
    const ltx = useContext(LoginContext);
    const { t } = useTranslation();
    const [openDownloadDialog, setOpenDownloadDialog] = useState(false);
    const [openUnavailableDialog, setOpenUnavailableDialog] = useState(false);
    const isSaveDisabled = !ltx.loginUser || ctx.processRouting;

    if (!track?.name) {
        return null;
    }

    function saveToCloud() {
        if (!ltx.isProAccount()) {
            setOpenUnavailableDialog(true);
            return;
        }
        if (isEmptyTrack(ctx.selectedGpxFile)) {
            ctx.setNotification({ text: t('web:none_point_error'), severity: 'warning' });
            return;
        }
        ctx.selectedGpxFile.save = true;
        ctx.setSelectedGpxFile({ ...ctx.selectedGpxFile });
    }

    // preview (track opened without the editor): Edit opens the Plan route editor, as Edit in the cloud track row
    function edit() {
        if (ctx.selectedLocalTrackObj?.preview) {
            ctx.setSelectedLocalTrackObj({ ...ctx.selectedLocalTrackObj, preview: false });
        }
        startEdit(ctx);
        updateTrackInfoBlock(ctx);
    }

    const dialogs = (
        <>
            {openDownloadDialog && (
                <DownloadTrackDialog dialogOpen={openDownloadDialog} setDialogOpen={setOpenDownloadDialog} />
            )}
            <UnavailableActionAlert open={openUnavailableDialog} onClose={() => setOpenUnavailableDialog(false)} />
        </>
    );

    // PROTOTYPE #3480: save/download as icons in the header bar (like iOS Save in the top toolbar)
    if (inHeader) {
        return (
            <>
                <Tooltip title={t('web:save_to_cloud')} arrow placement="bottom" disableInteractive>
                    <span>
                        <IconButton
                            id="se-local-track-actions-save-to-cloud"
                            className={headerStyles.sortIcon}
                            disabled={isSaveDisabled}
                            onClick={saveToCloud}
                        >
                            <CloudIcon style={isSaveDisabled ? { opacity: 0.4 } : undefined} />
                        </IconButton>
                    </span>
                </Tooltip>
                <Tooltip title={t('shared_string_download')} arrow placement="bottom" disableInteractive>
                    <IconButton
                        id="se-local-track-actions-download"
                        className={headerStyles.sortIcon}
                        onClick={() => setOpenDownloadDialog(true)}
                    >
                        <DownloadIcon />
                    </IconButton>
                </Tooltip>
                {dialogs}
            </>
        );
    }

    return (
        <>
            <Box className={styles.wptActionButtonContainer}>
                <BlueBtn
                    action={() => {}}
                    id="se-local-track-actions-appearance"
                    icon={<AppearanceIcon className={styles.wptActionButtonIconDisabled} />}
                    additionalStyle={{ flex: 1 }}
                    disabled
                />
                <BlueBtn
                    action={edit}
                    id="se-local-track-actions-edit"
                    icon={<EditIcon className={styles.wptActionButtonIcon} />}
                    tooltipTitle={t('shared_string_edit')}
                    additionalStyle={{ flex: 1 }}
                />
                <BlueBtn
                    action={saveToCloud}
                    id="se-local-track-actions-save-to-cloud"
                    icon={
                        <CloudIcon
                            className={isSaveDisabled ? styles.wptActionButtonIconDisabled : styles.wptActionButtonIcon}
                        />
                    }
                    tooltipTitle={t('web:save_to_cloud')}
                    disabled={isSaveDisabled}
                    additionalStyle={{ flex: 1 }}
                />
                <BlueBtn
                    action={() => setOpenDownloadDialog(true)}
                    id="se-local-track-actions-download"
                    icon={<DownloadIcon className={styles.wptActionButtonIcon} />}
                    tooltipTitle={t('shared_string_download')}
                    additionalStyle={{ flex: 1 }}
                />
            </Box>
            {dialogs}
        </>
    );
}
