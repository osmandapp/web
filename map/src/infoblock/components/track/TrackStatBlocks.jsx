import React, { useContext } from 'react';
import { Box, ButtonBase, Typography } from '@mui/material';
import { AccessTime, AvTimer, CallMade, CallReceived, Height, RouteOutlined, Speed } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import AppContext from '../../../context/AppContext';
import TracksManager from '../../../manager/track/TracksManager';
import {
    convertMeters,
    convertSpeedMS,
    getLargeLengthUnit,
    getSmallLengthUnit,
    getSpeedUnit,
    LARGE_UNIT,
} from '../../../menu/settings/units/UnitsConverter';
import { ELEVATION, SLOPE, SPEED } from '../../../graph/GraphManager';

// Android GpxBlockStatisticsBuilder order: distance, ascent, descent, altitude range,
// average speed, max speed, duration, moving time. A block shows only when its data exists.
// A click opens the chart that explains the number (Android: Analyze on map with preset charts).
export default function TrackStatBlocks({ onPick }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();
    const a = ctx.selectedGpxFile?.analysis;
    if (!a) {
        return null;
    }
    const len = ctx.unitsSettings.len;
    const small = (m) => `${convertMeters(m, len).toFixed(0)} ${t(getSmallLengthUnit(ctx))}`;
    const hasEle = a.hasElevationData && a.minElevation !== TracksManager.NAN_MARKER;
    const timeSpan = a.startTime && a.endTime > a.startTime ? a.endTime - a.startTime : 0;
    const hhmm = (ms) => {
        const min = Math.round(ms / 60000);
        return `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`;
    };

    const blocks = [
        a.totalDistance > 0 && {
            key: 'distance',
            icon: <RouteOutlined />,
            value: `${convertMeters(a.totalDistance, len, LARGE_UNIT).toFixed(1)} ${t(getLargeLengthUnit(ctx))}`,
            label: t('distance', 'Distance'),
            chart: ELEVATION,
        },
        hasEle && {
            key: 'up',
            icon: <CallMade />,
            value: small(a.diffElevationUp),
            label: t('altitude_ascent', 'Ascent'),
            chart: SLOPE,
        },
        hasEle && {
            key: 'down',
            icon: <CallReceived />,
            value: small(a.diffElevationDown),
            label: t('altitude_descent', 'Descent'),
            chart: SLOPE,
        },
        hasEle && {
            key: 'range',
            icon: <Height />,
            value: `${convertMeters(a.minElevation, len).toFixed(0)} – ${small(a.maxElevation)}`,
            label: t('altitude_range', 'Altitude range'),
            chart: ELEVATION,
        },
        a.hasSpeedData && {
            key: 'avg',
            icon: <Speed />,
            value: `${convertSpeedMS(a.avgSpeed, ctx.unitsSettings.speed).toFixed(1)} ${t(getSpeedUnit(ctx))}`,
            label: t('average_speed', 'Average speed'),
            chart: SPEED,
        },
        a.hasSpeedData && {
            key: 'max',
            icon: <Speed />,
            value: `${convertSpeedMS(a.maxSpeed, ctx.unitsSettings.speed).toFixed(1)} ${t(getSpeedUnit(ctx))}`,
            label: t('max_speed', 'Max speed'),
            chart: SPEED,
        },
        timeSpan > 0 && {
            key: 'dur',
            icon: <AccessTime />,
            value: hhmm(timeSpan),
            label: t('shared_string_duration', 'Duration'),
            chart: SPEED,
        },
        a.timeMoving > 0 && {
            key: 'moving',
            icon: <AvTimer />,
            value: hhmm(a.timeMoving),
            label: t('moving_time', 'Moving time'),
            chart: SPEED,
        },
    ].filter(Boolean);

    if (blocks.length === 0) {
        return null;
    }

    return (
        <Box
            id="se-track-stat-blocks"
            sx={{ display: 'flex', gap: 1, overflowX: 'auto', mx: -3, px: 2, pt: 0.5, pb: 1.5, scrollbarWidth: 'thin' }}
        >
            {blocks.map((b) => (
                <ButtonBase
                    key={b.key}
                    id={`se-stat-block-${b.key}`}
                    onClick={() => onPick?.(b.chart)}
                    sx={{
                        flex: 'none',
                        minWidth: 96,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        gap: '2px',
                        px: 1.5,
                        py: 1,
                        border: '1px solid #e0e0e0',
                        borderRadius: '6px',
                        textAlign: 'left',
                        '&:hover': { borderColor: 'var(--selected-color)', background: '#f5f9ff' },
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'var(--text-secondary)' }}>
                        {React.cloneElement(b.icon, { sx: { fontSize: 16 } })}
                        <Typography
                            sx={{ fontSize: 16, fontWeight: 500, color: 'var(--text-primary)', whiteSpace: 'nowrap' }}
                        >
                            {b.value}
                        </Typography>
                    </Box>
                    <Typography sx={{ fontSize: 12, color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                        {b.label}
                    </Typography>
                </ButtonBase>
            ))}
        </Box>
    );
}
