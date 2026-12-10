import React, { useContext, useMemo, useRef, useState } from 'react';
import { Box, Button, Chip, Divider, ListItemIcon, MenuItem, Paper, Typography } from '@mui/material';
import { MoreVert } from '@mui/icons-material';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, Filler, LinearScale, LineElement, PointElement, Tooltip } from 'chart.js';
import { useTranslation } from 'react-i18next';
import AppContext from '../../../context/AppContext';
import { chartSource, rangeStats } from '../../../graph/mapGraph/chartSource';
import { emitRouteZoom } from '../../../graph/mapGraph/routeCursor';
import { getAllPoints } from '../../../manager/track/TracksManager';
import { useGraphUnits } from '../../../util/hooks/useGraphUnits';
import { getLargeLengthUnit, getSmallLengthUnit, getSpeedUnit } from '../../../menu/settings/units/UnitsConverter';
import { startEdit, updateTrackInfoBlock } from '../../../menu/planroute/PlanRouteMenu';
import ActionsMenu from '../../../menu/actions/ActionsMenu';
import ThickDivider from '../../../frame/components/dividers/ThickDivider';
import { getSegments } from './routeGroups';
import { StatsRow } from './PlanRouteAnalyzeTab';
import { formatAltitude, formatDistance, formatDuration, formatHms, formatSpeed } from './planRouteStats';
import { ReactComponent as EditIcon } from '../../../assets/icons/ic_action_edit_track.svg';
import styles from '../../../menu/trackfavmenu.module.css';

ChartJS.register(LinearScale, LineElement, PointElement, Filler, Tooltip);

const ALTITUDE_COLOR = '#2f7bed';
const SPEED_COLOR = '#ff8800';
const SLOPE_COLOR = '#1fb07a';

// PROTOTYPE #3480: the Track tab of a local track opened without the editor, after iOS OATrackMenuTabSegments
// (Android SegmentsCard): per segment its title (from the second one), Overview / Altitude / Speed, a chart,
// four values, then "Analyze on map" and ⋮ Options.
export default function TrackSegmentsTab() {
    const ctx = useContext(AppContext);
    const track = ctx.selectedGpxFile;
    const source = useMemo(() => chartSource(track), [track]);
    const segments = useMemo(() => {
        const points = track?.points ?? [];
        const total = source.points.at(-1)?.distance ?? 0;
        return getSegments(points)
            .map((seg) => {
                const from = seg.index === 0 ? 0 : (points[seg.start]?.distanceTotal ?? 0);
                const to = points[seg.end]?.distanceTotal ?? total;
                return { ...seg, from, to };
            })
            .filter((seg) => seg.end > seg.start);
    }, [track, source]);

    if (!source.points.length || !segments.length) {
        return null;
    }
    return (
        <Box id="se-track-segments" sx={{ mx: -3, mt: -3 }}>
            {segments.map((seg, i) => (
                <React.Fragment key={seg.start}>
                    {i > 0 && <ThickDivider mt={'0px'} mb={'0px'} />}
                    <Segment seg={seg} source={source} track={track} title={segments.length > 1} />
                </React.Fragment>
            ))}
        </Box>
    );
}

function Segment({ seg, source, track, title }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();
    const units = useGraphUnits();
    const anchorEl = useRef(null);
    const [openActions, setOpenActions] = useState(false);

    const points = useMemo(
        () => source.points.filter((p) => p.distance >= seg.from && p.distance <= seg.to),
        [source, seg]
    );
    const stats = useMemo(() => rangeStats(source.points, seg.from, seg.to), [source, seg]);
    const hasAltitude = points.some((p) => p.elevation != null);
    const hasSpeed = points.some((p) => p.speed > 0);
    const modes = ['overview', hasAltitude && 'altitude', hasSpeed && 'speed'].filter(Boolean);
    const [mode, setMode] = useState('overview');

    // track points of the segment: start / end time and the map view of "Analyze on map"
    const segPoints = useMemo(() => getAllPoints((track?.points ?? []).slice(seg.start, seg.end + 1)), [track, seg]);
    const timeOf = (p) => p.ext?.time ?? p.time;
    const startTime = timeOf(segPoints.find((p) => timeOf(p) > 0) ?? {});
    const endTime = timeOf(segPoints.findLast((p) => timeOf(p) > 0) ?? {});

    if (!stats) {
        return null;
    }

    const average = (values) => (values.length ? values.reduce((a, b) => a + b, 0) / values.length : null);
    const timeText = (ms) =>
        new Date(ms).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }).replace(',', '');
    const rows = {
        overview: [
            [
                {
                    key: 'distance',
                    label: t('web:shared_string_distance'),
                    value: formatDistance(ctx, t, stats.distance),
                },
                {
                    key: 'duration',
                    label: hasSpeed ? t('duration') : t('web:shared_string_estimated_duration'),
                    value: stats.duration > 0 ? formatDuration(t, stats.duration) : '–',
                },
            ],
            startTime && endTime
                ? [
                      { key: 'start', label: t('shared_string_start_time'), value: timeText(startTime) },
                      { key: 'end', label: t('shared_string_end_time'), value: timeText(endTime) },
                  ]
                : null,
        ],
        altitude: [
            [
                {
                    key: 'avg-altitude',
                    label: t('web:average_altitude'),
                    value: formatAltitude(
                        ctx,
                        t,
                        average(points.filter((p) => p.elevation != null).map((p) => p.elevation))
                    ),
                },
                {
                    key: 'altitude-range',
                    label: t('web:altitude_range'),
                    value: `${Math.round(units.elevation(stats.altMin))}–${formatAltitude(ctx, t, stats.altMax)}`,
                },
            ],
            [
                { key: 'uphill', label: t('web:altitude_ascent'), value: formatAltitude(ctx, t, stats.uphill) },
                { key: 'downhill', label: t('web:altitude_descent'), value: formatAltitude(ctx, t, stats.downhill) },
            ],
        ],
        speed: [
            [
                {
                    key: 'avg-speed',
                    label: t('web:map_widget_average_speed'),
                    value: formatSpeed(ctx, t, stats.avgSpeed),
                },
                { key: 'max-speed', label: t('web:gpx_max_speed'), value: formatSpeed(ctx, t, stats.maxSpeed) },
            ],
            [
                { key: 'time-moving', label: t('web:shared_string_time_moving'), value: formatHms(stats.timeInMotion) },
                {
                    key: 'distance-moving',
                    label: t('web:distance_moving'),
                    value: formatDistance(ctx, t, stats.distance),
                },
            ],
        ],
    };
    const shown = modes.includes(mode) ? mode : 'overview';

    function analyzeOnMap() {
        ctx.setTrackGraphHidden(false);
        const total = source.points.at(-1).distance || 1;
        emitRouteZoom({
            from: seg.from / total,
            to: seg.to / total,
            latlngs: segPoints.filter((p) => p.lat != null).map((p) => [p.lat, p.lng ?? p.lon]),
        });
    }

    function edit() {
        setOpenActions(false);
        if (ctx.selectedLocalTrackObj?.preview) {
            ctx.setSelectedLocalTrackObj({ ...ctx.selectedLocalTrackObj, preview: false });
        }
        startEdit(ctx);
        updateTrackInfoBlock(ctx);
    }

    const chipSx = (on) => ({
        height: 30,
        fontSize: 13,
        fontWeight: 500,
        borderRadius: '40px',
        ...(on
            ? { background: 'var(--selected-color)', color: '#fff', '&:hover': { background: 'var(--selected-color)' } }
            : { background: '#fff', color: 'var(--selected-color)', border: '1px solid #ccc' }),
    });
    const modeLabel = {
        overview: t('shared_string_overview'),
        altitude: t('altitude'),
        speed: t('shared_string_speed'),
    };

    return (
        <Box id={`se-track-segment-${seg.index}`}>
            {title && (
                <Typography sx={{ px: 2, pt: 2, fontSize: 16, fontWeight: 500 }}>
                    {t('segments_count', { number: seg.index + 1 })}
                </Typography>
            )}
            {modes.length > 1 && (
                <Box sx={{ display: 'flex', gap: 0.75, px: 2, pt: 2 }}>
                    {modes.map((m) => (
                        <Chip
                            key={m}
                            id={`se-track-segment-mode-${m}`}
                            label={modeLabel[m]}
                            onClick={() => setMode(m)}
                            sx={chipSx(m === shown)}
                        />
                    ))}
                </Box>
            )}
            <SegmentChart points={points} mode={shown} units={units} hasAltitude={hasAltitude} />
            <Divider />
            {rows[shown].filter(Boolean).map((row, i) => (
                <React.Fragment key={i}>
                    {i > 0 && <Divider sx={{ mx: 2 }} />}
                    <StatsRow items={row} />
                </React.Fragment>
            ))}
            <Divider />
            <Box sx={{ display: 'flex', alignItems: 'center', px: 1, py: 0.5 }}>
                <Button
                    id={`se-track-segment-analyze-${seg.index}`}
                    onClick={analyzeOnMap}
                    sx={{ textTransform: 'none', fontSize: 15, flex: 1, justifyContent: 'flex-start' }}
                >
                    {t('web:analyze_on_map')}
                </Button>
                <Button
                    ref={anchorEl}
                    id={`se-track-segment-options-${seg.index}`}
                    onClick={() => setOpenActions(true)}
                    endIcon={<MoreVert />}
                    sx={{ textTransform: 'none', fontSize: 15 }}
                >
                    {t('web:shared_string_options')}
                </Button>
            </Box>
            <ActionsMenu
                open={openActions}
                setOpen={setOpenActions}
                anchorEl={anchorEl}
                actions={
                    <Paper id="se-track-segment-actions" className={styles.actions}>
                        <MenuItem className={styles.action} onClick={edit}>
                            <ListItemIcon className={styles.iconAction}>
                                <EditIcon />
                            </ListItemIcon>
                            <Typography variant="inherit" className={styles.actionName} noWrap>
                                {t('shared_string_edit')}
                            </Typography>
                        </MenuItem>
                    </Paper>
                }
            />
        </Box>
    );
}

// iOS: Overview shows altitude and speed, Altitude shows altitude and slope, Speed shows speed
function SegmentChart({ points, mode, units, hasAltitude }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();
    const series = {
        overview: [hasAltitude && 'altitude', 'speed'],
        altitude: ['altitude', 'slope'],
        speed: ['speed'],
    }[mode].filter(Boolean);
    const value = {
        altitude: (p) => units.elevation(p.elevation),
        slope: (p) => p.slope,
        speed: (p) => (p.speed > 0 ? units.speed(p.speed) : null),
    };
    const color = { altitude: ALTITUDE_COLOR, slope: SLOPE_COLOR, speed: SPEED_COLOR };
    const unit = {
        altitude: t(getSmallLengthUnit(ctx)),
        slope: '%',
        speed: t(getSpeedUnit(ctx)),
    };
    const used = series.filter((key) => points.some((p) => value[key](p) != null));
    if (!used.length) {
        return null;
    }
    const data = {
        datasets: used.map((key, i) => ({
            label: key,
            yAxisID: i === 0 ? 'y' : 'y1',
            data: points.map((p) => ({ x: units.distance(p.distance), y: value[key](p) })),
            borderColor: color[key],
            backgroundColor: key === 'altitude' ? 'rgba(47, 123, 237, 0.15)' : color[key],
            fill: key === 'altitude' && i === 0,
            borderWidth: 1.5,
            pointRadius: 0,
            spanGaps: true,
        })),
    };
    const tick = (v) => (Number.isInteger(v) ? v : Number(v.toFixed(1)));
    const options = {
        animation: false,
        maintainAspectRatio: false,
        parsing: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: {
            x: {
                type: 'linear',
                min: points[0].distance ? units.distance(points[0].distance) : 0,
                max: units.distance(points.at(-1).distance),
                ticks: { maxTicksLimit: 5, callback: (v) => `${tick(v)} ${t(getLargeLengthUnit(ctx))}` },
                grid: { display: false },
            },
            y: {
                position: 'left',
                ticks: { maxTicksLimit: 4, callback: (v) => `${tick(v)} ${unit[used[0]]}` },
            },
            ...(used[1] && {
                y1: {
                    position: 'right',
                    grid: { display: false },
                    ticks: { maxTicksLimit: 4, callback: (v) => `${tick(v)} ${unit[used[1]]}` },
                },
            }),
        },
    };
    return (
        <Box sx={{ height: 150, px: 1, pt: 1.5 }}>
            <Line data={data} options={options} />
        </Box>
    );
}
