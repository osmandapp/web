import React, { useContext, useState } from 'react';
import { Box, Dialog, Divider, IconButton, MenuItem, Typography } from '@mui/material';
import { Close } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import AppContext from '../../context/AppContext';
import LoginContext from '../../context/LoginContext';
import AttachRoadsPanel, { AttachRoadsIcon } from '../track/AttachRoadsPanel';
import { ReactComponent as TerrainIcon } from '../../assets/icons/ic_action_terrain.svg';
import { ReactComponent as ProIcon } from '../../assets/pro.svg';

// PROTOTYPE #3480: "Recalculate elevation" as iOS GetElevationDataViewController — two methods:
// "Use nearby roads" (attach to roads: profile and threshold, may change the geometry) and
// "Use Terrain maps" (SRTM, the geometry stays). On the web both are OsmAnd Pro.
// The dialog does not block the map, so the attached track can be seen while the profile is picked.
// roadsOnly: straight to Attach to roads (Turn-by-turn of a track without turns)
export default function GetElevationDialog({ onClose, onTerrain, roadsOnly = false }) {
    const ctx = useContext(AppContext);
    const { isProAccount } = useContext(LoginContext);
    const { t } = useTranslation();
    const [roads, setRoads] = useState(roadsOnly);
    const isPro = isProAccount();

    function pick(method) {
        if (!isPro) {
            ctx.setOpenProFeatures({ type: method });
            onClose();
            return;
        }
        if (method === 'roads') {
            setRoads(true);
        } else {
            onTerrain();
            onClose();
        }
    }

    const row = (id, icon, title, subtitle, method) => (
        <MenuItem id={id} onClick={() => pick(method)} sx={{ py: 1.5, gap: 2, whiteSpace: 'normal' }}>
            <Box
                sx={{ display: 'flex', color: 'var(--selected-color)', '& svg, & svg path': { fill: 'currentColor' } }}
            >
                {icon}
            </Box>
            <Box sx={{ flex: 1 }}>
                <Typography sx={{ fontSize: 16 }}>{title}</Typography>
                <Typography sx={{ fontSize: 14, color: 'var(--text-secondary)' }}>{subtitle}</Typography>
            </Box>
            {!isPro && <ProIcon />}
        </MenuItem>
    );

    return (
        <Dialog
            open
            onClose={onClose}
            hideBackdrop
            disableEnforceFocus
            disableScrollLock
            sx={{ pointerEvents: 'none' }}
            PaperProps={{
                id: 'se-get-elevation-dialog',
                sx: { pointerEvents: 'auto', position: 'absolute', top: 72, right: 24, m: 0, width: 400, px: 3, pb: 2 },
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', mx: -1.5, mt: 1 }}>
                <IconButton id="se-get-elevation-close" onClick={onClose}>
                    <Close />
                </IconButton>
                <Typography sx={{ flex: 1, textAlign: 'center', fontSize: 17, fontWeight: 600, mr: 5 }}>
                    {roadsOnly ? t('web:attach_gpx_title') : t('web:get_elevation_data')}
                </Typography>
            </Box>
            {roads ? (
                <AttachRoadsPanel onClose={onClose} />
            ) : (
                <>
                    <Typography sx={{ fontSize: 14, color: 'var(--text-secondary)', my: 2 }}>
                        {t('web:get_elevation_data_description')}
                    </Typography>
                    <Box sx={{ mx: -3, borderTop: '1px solid #e6e6e6', borderBottom: '1px solid #e6e6e6' }}>
                        {row(
                            'se-get-elevation-nearby-roads',
                            <AttachRoadsIcon style={{ width: 24, height: 24 }} />,
                            t('web:use_nearby_roads'),
                            t('web:may_adjust_track_geometry'),
                            'roads'
                        )}
                        <Divider sx={{ ml: 8 }} />
                        {row(
                            'se-get-elevation-terrain',
                            <TerrainIcon style={{ width: 24, height: 24 }} />,
                            t('web:use_terrain_maps'),
                            t('web:track_geometry_stays_unchanged'),
                            'terrain'
                        )}
                    </Box>
                </>
            )}
        </Dialog>
    );
}
