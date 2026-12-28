import React, { useContext } from 'react';
import { Box, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import AppContext from '../../context/AppContext';
import SelectItemBoolean from '../../frame/components/items/SelectItemBoolean';
import { CURVY_MODES, getCurvyMode, hasCurvyParams, withCurvyMode } from '../../store/geoRouter/curvature';
import styles from './routemenu.module.css';

const SHOW_ROADS_OPTION = 'route.map.curvyRoads';

export default function CurvyRoadsControl() {
    const { t } = useTranslation();
    const { routeObject } = useContext(AppContext);
    const params = routeObject.getParams();

    if (!hasCurvyParams(params)) {
        return null;
    }

    const selectMode = (e, mode) => {
        if (mode) {
            routeObject.onParamsChanged({ params: withCurvyMode(params, mode) });
        }
    };

    return (
        <Box id="se-curvy-roads">
            <Box className={styles.curvyRoads}>
                <Typography className={styles.curvatureTitle} gutterBottom>
                    {t('web:curvy_roads')}
                </Typography>
                <ToggleButtonGroup
                    exclusive
                    fullWidth
                    size="small"
                    color="primary"
                    value={getCurvyMode(params)}
                    onChange={selectMode}
                >
                    {CURVY_MODES.map((mode) => (
                        <ToggleButton
                            key={mode}
                            id={`se-curvy-mode-${mode}`}
                            value={mode}
                            className={styles.curvyRoadsMode}
                        >
                            {t(`web:curvy_mode_${mode}`)}
                        </ToggleButton>
                    ))}
                </ToggleButtonGroup>
            </Box>
            <SelectItemBoolean
                title={t('web:curvy_roads_show')}
                checked={routeObject.getOption(SHOW_ROADS_OPTION)}
                onToggle={(checked) => routeObject.setOption(SHOW_ROADS_OPTION, checked)}
                boldTitle={false}
                showDivider={false}
                className={styles.navigationSettingsItem}
            />
        </Box>
    );
}
