import React, { useContext, useEffect } from 'react';
import { Box, Tooltip, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import AppContext from '../../context/AppContext';
import { convertMeters, getLargeLengthUnit, LARGE_UNIT } from '../settings/units/UnitsConverter';
import { ROUTE_POINTS_FINISH, ROUTE_POINTS_START, ROUTE_POINTS_VIA } from '../../store/geoRouter/profileConstants';
import { CURVATURE_COLORS, CURVY_MODES, getCurvyMode } from '../../store/geoRouter/curvature';
import styles from './routemenu.module.css';

const BENDS = ['hairpin', 'sharp', 'smooth'];

function formatTime(seconds) {
    const min = Math.round(seconds / 60);

    return `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`;
}

export default function RouteCurvatureCard({ routeProps, tried, setTried }) {
    const ctx = useContext(AppContext);
    const { routeObject } = ctx;
    const { t } = useTranslation();
    const curvature = routeProps?.curvature;
    const overall = routeProps?.overall;

    const mode = getCurvyMode(routeObject.getParams());
    const key = JSON.stringify([
        routeObject.getProfile()?.profile,
        routeObject.getOption(ROUTE_POINTS_START),
        routeObject.getOption(ROUTE_POINTS_VIA),
        routeObject.getOption(ROUTE_POINTS_FINISH),
    ]);

    useEffect(() => {
        if (curvature && overall) {
            setTried((prev) => ({
                key,
                modes: { ...(prev.key === key ? prev.modes : {}), [mode]: { curvature, overall } },
            }));
        }
        // a new route is the only reason to store: the mode changes before its route is ready
    }, [curvature]);

    if (!curvature || !overall?.distance) {
        return null;
    }

    const total = curvature.meters.reduce((a, b) => a + b, 0) || 1;
    const unit = t(getLargeLengthUnit(ctx));
    const distance = (meters) => {
        const value = convertMeters(meters, ctx.unitsSettings.len, LARGE_UNIT);

        return value.toFixed(value < 10 ? 1 : 0);
    };
    const rows = CURVY_MODES.filter((m) => tried.key === key && tried.modes[m]);

    return (
        <Box id="se-route-curvature" className={styles.curvature}>
            <Box className={styles.curvatureHeader}>
                <Typography className={styles.curvatureTitle}>{t('web:curvature')}</Typography>
                <Tooltip title={t('web:curvature_score_desc')} arrow>
                    <Typography id="se-curvature-score" className={styles.curvatureValue}>
                        {curvature.score}
                        <span className={styles.curvatureLabel}> / 100</span>
                    </Typography>
                </Tooltip>
            </Box>
            <Box className={styles.curvatureBar}>
                {curvature.meters.map((m, c) => (
                    <Box key={c} style={{ width: `${(100 * m) / total}%`, backgroundColor: CURVATURE_COLORS[c] }} />
                ))}
            </Box>
            {curvature.meters.map((m, c) => (
                <Box key={c} className={styles.curvatureClass}>
                    <Box className={styles.curvatureDot} style={{ backgroundColor: CURVATURE_COLORS[c] }} />
                    {t(`web:curvature_class_${c}`)}
                    <Box className={styles.curvatureLength}>
                        {distance(m)} {unit}
                        <span className={styles.curvaturePercent}>{Math.round((100 * m) / total)}%</span>
                    </Box>
                </Box>
            ))}
            <Box id="se-route-bends" className={styles.curvatureBends}>
                {BENDS.map((type) => (
                    <Tooltip key={type} title={t(`web:bends_${type}_desc`)} arrow>
                        <Box>
                            <Typography className={styles.curvatureValue}>{curvature.bends[type]}</Typography>
                            <Typography className={styles.curvatureLabel}>{t(`web:bends_${type}`)}</Typography>
                        </Box>
                    </Tooltip>
                ))}
            </Box>
            {rows.length > 1 && (
                <table id="se-curvature-compare" className={styles.curvatureCompare}>
                    <thead>
                        <tr>
                            <th>{t('web:curvature_compare')}</th>
                            <th>{unit}</th>
                            <th>{t('web:curvature_time')}</th>
                            <th>{t('web:bends_hairpin')}</th>
                            <th>{t('web:curvature_score')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((m) => (
                            <tr key={m} className={m === mode ? styles.curvatureCompareCurrent : ''}>
                                <td>{t(`web:curvy_mode_${m}`)}</td>
                                <td>{distance(tried.modes[m].overall.distance)}</td>
                                <td>{formatTime(tried.modes[m].overall.time)}</td>
                                <td>{tried.modes[m].curvature.bends.hairpin}</td>
                                <td>{tried.modes[m].curvature.score}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </Box>
    );
}
