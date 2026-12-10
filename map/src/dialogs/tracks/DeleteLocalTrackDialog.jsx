import React, { useContext } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { useTranslation } from 'react-i18next';
import AppContext from '../../context/AppContext';
import { clearAllLocalTracks, deleteLocalTracksByIndexes } from '../../context/LocalTrackStorage';
import dialogStyles from '../dialog.module.css';

// Deletes one local track (index) or all of them (index omitted). Styled like DeleteFolderDialog.
export default function DeleteLocalTrackDialog({ setOpenDialog, track = null, index = null }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();
    const all = index === null;

    function deleteTracks() {
        if (all) {
            clearAllLocalTracks(ctx);
        } else {
            deleteLocalTracksByIndexes(ctx, [index]);
        }
        setOpenDialog(false);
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
                    ? t('web:delete_all_local_tracks', { count: ctx.localTracks.length })
                    : t('web:delete_local_track', { name: track?.name })}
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
