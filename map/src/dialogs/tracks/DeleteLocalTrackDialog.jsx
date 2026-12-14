import React, { useContext } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { useTranslation } from 'react-i18next';
import AppContext from '../../context/AppContext';
import { clearAllLocalTracks, deleteLocalTracksByIndexes, getNamedLocalTracks } from '../../context/LocalTrackStorage';
import { closeDeletedTrack } from '../../manager/track/DeleteTrackManager';
import dialogStyles from '../dialog.module.css';

export default function DeleteLocalTrackDialog({ setOpenDialog, track = null, all = false, setShowInfoBlock = null }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();

    function deleteTracks() {
        if (all) {
            clearAllLocalTracks(ctx);
        } else {
            deleteTrack();
        }
        setOpenDialog(false);
    }

    function deleteTrack() {
        const index = ctx.localTracks.findIndex((tr) => tr?.name === track.name);
        if (index !== -1) {
            deleteLocalTracksByIndexes(ctx, [index]);
        }
        if (ctx.selectedGpxFile?.name === track.name) {
            closeDeletedTrack(ctx, setShowInfoBlock);
        }
    }

    return (
        <Dialog
            id="se-delete-local-track-dialog"
            open={true}
            onClose={() => setOpenDialog(false)}
            onClick={(e) => e.stopPropagation()}
        >
            <DialogTitle className={dialogStyles.title}>
                {all ? t('web:delete_all_local_tracks_title') : t('web:delete_local_track_title')}
            </DialogTitle>
            <DialogContent className={dialogStyles.content}>
                {all
                    ? t('web:delete_all_local_tracks', { count: getNamedLocalTracks(ctx).length })
                    : t('web:delete_local_track', { name: track.name })}
            </DialogContent>
            <DialogActions>
                <Button className={dialogStyles.button} onClick={() => setOpenDialog(false)}>
                    {t('shared_string_cancel')}
                </Button>
                <Button id="se-delete-local-track-submit" className={dialogStyles.button} onClick={deleteTracks}>
                    {t('shared_string_delete')}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
