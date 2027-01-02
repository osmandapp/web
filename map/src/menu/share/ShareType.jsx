import styles from './share.module.css';
import { Box, ListItemIcon, ListItemText, MenuItem, Paper, Typography } from '@mui/material';
import { ExpandMore } from '@mui/icons-material';
import MenuItemWithLines from '../components/MenuItemWithLines';
import React, { useContext, useRef, useState } from 'react';
import ActionsMenu from '../actions/ActionsMenu';
import DeleteShareFileDialog from './DeleteShareFileDialog';
import { useTranslation } from 'react-i18next';
import AppContext from '../../context/AppContext';
import { changeShareTypeFile } from '../../manager/ShareManager';

export default function ShareType({ selectedShareType, shareTypes }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();
    const anchorEl = useRef(null);
    const [openShareTypesMenu, setOpenShareTypesMenu] = useState(false);
    const [openDeleteShareFileDialog, setOpenDeleteShareFileDialog] = useState(false);
    const [changing, setChanging] = useState(false);

    async function changeShareType(type) {
        setChanging(true);
        try {
            await changeShareTypeFile({ file: ctx.shareFile.mainFile, shareType: type.key, ctx });
        } finally {
            setChanging(false);
        }
    }

    return (
        <>
            <MenuItem
                id={'se-share-type'}
                className={styles.shareTypeSelect}
                disabled={changing}
                onClick={() => setOpenShareTypesMenu(true)}
            >
                <ListItemIcon className={styles.shareTypeIcon}>{selectedShareType.icon}</ListItemIcon>
                <ListItemText>
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                        }}
                    >
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                            }}
                        >
                            <Typography className={styles.shareTypeText}>{t('web:share_access')}</Typography>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <Typography
                                id={`se-selected-share-type-${selectedShareType.name}`}
                                variant="body2"
                                className={styles.shareType}
                                noWrap
                            >
                                {selectedShareType.name}
                            </Typography>
                            <ExpandMore sx={{ color: 'var(--text-secondary)', ml: 1 }} ref={anchorEl} />
                        </div>
                    </div>
                </ListItemText>
            </MenuItem>
            <Box sx={{ ml: 8, mr: 2, mb: 2 }}>
                <MenuItemWithLines name={selectedShareType.info} maxLines={2} className={styles.shareTypeTextInfo} />
            </Box>
            <ActionsMenu
                open={openShareTypesMenu}
                setOpen={setOpenShareTypesMenu}
                anchorEl={anchorEl}
                actions={
                    <Box id={'se-actions-share-type'}>
                        <Paper>
                            {Object.values(shareTypes).map((item) => {
                                return (
                                    <MenuItem
                                        id={`se-share-type-${item.name}`}
                                        key={item.key}
                                        onClick={() => {
                                            setOpenShareTypesMenu(false);
                                            if (item.key === selectedShareType.key) return;
                                            if (item.key === shareTypes.private.key) {
                                                setOpenDeleteShareFileDialog(true);
                                            } else {
                                                changeShareType(item).then();
                                            }
                                        }}
                                    >
                                        {item.name}
                                    </MenuItem>
                                );
                            })}
                        </Paper>
                    </Box>
                }
            />
            {openDeleteShareFileDialog && (
                <DeleteShareFileDialog
                    dialogOpen={openDeleteShareFileDialog}
                    setDialogOpen={setOpenDeleteShareFileDialog}
                    currentType={selectedShareType.key}
                    shareTypes={shareTypes}
                    changeShareType={changeShareType}
                    changing={changing}
                />
            )}
        </>
    );
}
