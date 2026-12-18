import React, { useContext } from 'react';
import { Box, ButtonBase, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import AppContext from '../../../context/AppContext';
import LoginContext from '../../../context/LoginContext';
import { ColorCircle } from '../../../infoblock/components/favorite/structure/ColorSelectionPanel';
import { getLastUsedColors, isSameColor, markPaletteColorUsed } from '../../../manager/ColorPaletteManager';
import { getCloudTrackAppearance, openTrackAppearance } from '../../../manager/track/TrackAppearanceManager';
import { saveTrackAppearance } from '../../../manager/track/SaveTrackManager';
import useUserPalette from '../../../util/hooks/useUserPalette';
import { ReactComponent as AppearanceIcon } from '../../../assets/icons/ic_action_appearance.svg';
import styles from '../../trackfavmenu.module.css';

const QUICK_COLORS_COUNT = 6;
const QUICK_COLOR_SIZE = 24;
const QUICK_COLOR_CONTAINER = 32;

export default function TrackAppearanceAction({ track, setDisplayTrack, setOpenActions }) {
    const ctx = useContext(AppContext);
    const { isProAccount } = useContext(LoginContext);

    const { t } = useTranslation();
    const [palette] = useUserPalette();

    const colors = getLastUsedColors(palette, QUICK_COLORS_COUNT);
    const appearance = getCloudTrackAppearance(ctx, track.name);

    async function openAppearance() {
        setOpenActions(false);
        await openTrackAppearance(ctx, track, setDisplayTrack);
    }

    async function applyColor(color) {
        setOpenActions(false);
        if (isSameColor(color, appearance.color)) {
            return;
        }
        const saved = await saveTrackAppearance(ctx, track.name, { color });
        if (saved) {
            markPaletteColorUsed(isProAccount(), color, ctx.setNotification).then();
        }
    }

    return (
        <>
            <MenuItem id="se-track-appearance-action" className={styles.action} onClick={openAppearance}>
                <ListItemIcon className={styles.iconAction}>
                    <AppearanceIcon />
                </ListItemIcon>
                <ListItemText>
                    <Typography variant="inherit" className={styles.actionName} noWrap>
                        {t('shared_string_appearance')}
                    </Typography>
                </ListItemText>
            </MenuItem>
            {colors.length > 0 && (
                <Box id="se-track-quick-colors" className={styles.quickColors}>
                    {colors.map((color, index) => (
                        <ButtonBase
                            key={`${color}-${index}`}
                            id={`se-track-quick-color-${color.replace(/^#/, '')}`}
                            className={styles.quickColor}
                            onClick={() => applyColor(color)}
                        >
                            <ColorCircle
                                color={color}
                                size={QUICK_COLOR_SIZE}
                                containerSize={QUICK_COLOR_CONTAINER}
                                selected={isSameColor(color, appearance.color)}
                            />
                        </ButtonBase>
                    ))}
                </Box>
            )}
        </>
    );
}
