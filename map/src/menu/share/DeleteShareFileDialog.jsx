import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';
import { Button } from '@mui/material';
import { changeShareTypeFile } from '../../manager/ShareManager';
import { useContext } from 'react';
import AppContext from '../../context/AppContext';
import { Trans, useTranslation } from 'react-i18next';

export default function DeleteShareFileDialog({
    dialogOpen,
    setDialogOpen,
    currentType,
    shareTypes,
    setSelectedShareType,
}) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();

    const handleChangeType = async (type) => {
        const changed = await changeShareTypeFile({ file: ctx.shareFile.mainFile, shareType: type, ctx });
        if (changed) {
            setSelectedShareType(shareTypes[type]);
        }
        setDialogOpen(false);
    };

    return (
        <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
            <DialogTitle>{t('web:change_access')}</DialogTitle>
            <DialogContent>
                <DialogContentText>
                    <Trans i18nKey="web:share_change_access_private_desc" components={{ strong: <strong /> }} />
                    <br />
                    <br />
                    <Trans i18nKey="web:share_change_access_request_desc" components={{ strong: <strong /> }} />
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                {currentType !== shareTypes.request.key && (
                    <Button onClick={() => handleChangeType(shareTypes.request.key)}>{shareTypes.request.name}</Button>
                )}
                <Button onClick={() => setDialogOpen(false)} color="primary">
                    {t('shared_string_cancel')}
                </Button>
                <Button onClick={() => handleChangeType(shareTypes.private.key)} color="primary">
                    {t('shared_string_apply')}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
