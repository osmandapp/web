import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Box, Button, Divider, IconButton, MenuItem, Select, Tooltip as MuiTooltip } from '@mui/material';
import { ChevronLeft, ChevronRight, UnfoldMore, ZoomOutMap } from '@mui/icons-material';
import zoomPlugin from 'chartjs-plugin-zoom';
import { Chart } from 'react-chartjs-2';
import { Chart as ChartJS, Filler, LinearScale, LineController, LineElement, PointElement, Tooltip } from 'chart.js';
import { useTranslation } from 'react-i18next';
import AppContext from '../../context/AppContext';
import TracksManager from '../../manager/track/TracksManager';
import { applyAnalysisAnswer } from '../../context/TracksRoutingCache';
import { chartSource, nearestByDistance } from './chartSource';
import { CURSOR_LINE_COLOR, emitRouteCursor, emitRouteViewport, useRouteCursor, useRouteZoom } from './routeCursor';
import GetElevationDialog from './GetElevationDialog';
import { useGraphUnits } from '../../util/hooks/useGraphUnits';
import { getLargeLengthUnit, getSmallLengthUnit, getSpeedUnit } from '../../menu/settings/units/UnitsConverter';

ChartJS.register(LinearScale, LineController, LineElement, PointElement, Tooltip, Filler, zoomPlugin);

// PROTOTYPE #3479/#3480: the track chart of iOS Plan route Analyze (GpxUIHelper.refreshRouteLineChart):
// a Y picker with one or two series (Altitude/Slope…), an X picker (Distance / Time) and
// "Recalculate elevation". Under the map on desktop (variant "bottom"), inside Analyze on mobile ("card").
const SERIES = {
    altitude: { label: 'altitude', color: '#237bff', fill: 'rgba(35, 123, 255, 0.12)' },
    slope: { label: 'shared_string_slope', color: '#1fae86' },
    speed: { label: 'shared_string_speed', color: '#ff8800' },
};

export default function TrackChart({ variant = 'bottom', width = null, height = 150 }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();
    const units = useGraphUnits();
    const chartRef = useRef(null);
    const [loading, setLoading] = useState(false);

    const track = ctx.selectedGpxFile;
    const data = useMemo(() => chartSource(track), [track]);

    const available = Object.keys(SERIES).filter((k) => data.has[k]);
    const yOptions = useMemo(() => {
        const singles = available.map((k) => [k]);
        const pairs = [];
        available.forEach((a, i) => available.slice(i + 1).forEach((b) => pairs.push([a, b])));
        return [...pairs, ...singles];
    }, [available.join()]);
    const xOptions = data.has.time ? ['distance', 'time'] : ['distance'];

    const [yChoice, setYChoice] = useState(null);
    const [xChoice, setXChoice] = useState('distance');
    const yKey = yOptions.some((o) => o.join('/') === yChoice) ? yChoice : yOptions[0]?.join('/');
    const xKey = xOptions.includes(xChoice) ? xChoice : 'distance';
    const ySeries = yKey ? yKey.split('/') : [];

    const yTitle = (key) =>
        key
            .split('/')
            .map((k) => t(SERIES[k].label))
            .join('/');
    const xTitle = (key) => (key === 'time' ? t('web:shared_string_time') : t('web:shared_string_distance'));

    const graphData = useMemo(() => {
        const datasets = ySeries.map((key, i) => ({
            label: t(SERIES[key].label),
            yAxisID: i === 0 ? 'y' : 'y1',
            data: data.points.map((p) => ({
                x: xKey === 'time' ? p.time : units.distance(p.distance),
                y: valueOf(p, key, units),
                lat: p.lat,
                lng: p.lng,
            })),
            borderColor: SERIES[key].color,
            backgroundColor: SERIES[key].fill ?? SERIES[key].color,
            fill: key === 'altitude' && i === 0,
            borderWidth: 1.5,
            pointRadius: 0,
            spanGaps: true,
        }));
        return { datasets };
    }, [data, yKey, xKey, units]);

    // zoom: drag over the chart (or ctrl + wheel) selects a part; reset and left/right appear then
    const xMax = data.points.length
        ? xKey === 'time'
            ? data.points.at(-1).time
            : units.distance(data.points.at(-1).distance)
        : 1;
    const [view, setView] = useState(null);
    useEffect(() => setView(null), [data, xKey, units]);
    // "Analyze on map" of a segment (Track tab): zoom to its part
    useRouteZoom(
        (request) => {
            if (!request || !data.points.length) {
                setView(null);
                return;
            }
            const total = data.points.at(-1).distance || 1;
            const x = (share) =>
                xKey === 'time'
                    ? (data.points.find((p) => p.distance >= share * total) ?? data.points.at(-1)).time
                    : share * xMax;
            setView(request.from <= 0 && request.to >= 1 ? null : { min: x(request.from), max: x(request.to) });
        },
        { takePending: true }
    );
    useEffect(() => {
        const fraction = (x) => {
            if (xKey !== 'time') {
                return x / xMax;
            }
            const total = data.points.at(-1)?.distance || 1;
            const p = data.points.find((pt) => pt.time >= x) ?? data.points.at(-1);
            return p.distance / total;
        };
        emitRouteViewport(view ? { from: fraction(view.min), to: fraction(view.max) } : null);
    }, [view]);
    useEffect(() => () => emitRouteViewport(null), []);

    function pan(direction) {
        setView((v) => {
            if (!v) {
                return v;
            }
            const width = v.max - v.min;
            const min = Math.min(Math.max(0, v.min + (direction * width) / 2), xMax - width);
            return { min, max: min + width };
        });
    }

    const unitOf = (key) =>
        key === 'altitude' ? t(getSmallLengthUnit(ctx)) : key === 'speed' ? t(getSpeedUnit(ctx)) : '%';

    const options = useMemo(
        () => ({
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            interaction: { mode: 'index', intersect: false },
            onHover: (event, elements) => {
                const index = elements?.[0]?.index;
                const raw = index != null && graphData.datasets[0]?.data[index];
                if (ctx.mapMarkerListener) {
                    if (raw?.lat != null) {
                        ctx.mapMarkerListener(raw.lat, raw.lng);
                    } else {
                        ctx.mapMarkerListener(null);
                    }
                }
                const total = data.points.at(-1)?.distance;
                emitRouteCursor(raw && total > 0 ? data.points[index].distance / total : null, 'chart');
            },
            scales: {
                x: {
                    type: 'linear',
                    min: view?.min ?? 0,
                    max: view?.max ?? xMax,
                    ticks: {
                        maxTicksLimit: 8,
                        callback: (v) =>
                            xKey === 'time'
                                ? hhmm(v)
                                : `${roundTick(v)}${v === 0 ? ' ' + t(getLargeLengthUnit(ctx)) : ''}`,
                    },
                    grid: { display: false },
                },
                ...Object.fromEntries(
                    ySeries.map((key, i) => [
                        i === 0 ? 'y' : 'y1',
                        {
                            position: i === 0 ? 'left' : 'right',
                            grid: { display: i === 0, borderDash: [4, 4], color: '#e0e0e0' },
                            ticks: {
                                color: SERIES[key].color,
                                maxTicksLimit: 4,
                                callback: (v) => `${Number.isInteger(v) ? v : Number(v.toFixed(1))} ${unitOf(key)}`,
                            },
                        },
                    ])
                ),
            },
            plugins: {
                legend: { display: false },
                zoom: {
                    limits: { x: { min: 0, max: xMax, minRange: xMax / 200 } },
                    zoom: {
                        mode: 'x',
                        drag: {
                            enabled: true,
                            threshold: 8,
                            backgroundColor: 'rgba(35, 123, 255, 0.12)',
                            borderColor: 'rgba(35, 123, 255, 0.5)',
                            borderWidth: 1,
                        },
                        wheel: { enabled: true, modifierKey: 'ctrl' },
                        onZoomComplete: ({ chart }) => setView({ min: chart.scales.x.min, max: chart.scales.x.max }),
                    },
                },
                tooltip: {
                    enabled: true,
                    callbacks: {
                        title: (items) => {
                            const x = items[0]?.parsed?.x;
                            return xKey === 'time' ? hhmm(x) : `${roundTick(x)} ${t(getLargeLengthUnit(ctx))}`;
                        },
                        label: (item) =>
                            `${item.dataset.label}: ${Math.round(item.parsed.y * 10) / 10} ${unitOf(ySeries[item.datasetIndex])}`,
                    },
                },
            },
        }),
        [graphData, yKey, xKey, units, view, ctx.mapMarkerListener]
    );

    // the cursor line, also when the place is picked on a road attribute bar
    const cursor = useRouteCursor();
    const cursorX = useRef(null);
    useEffect(() => {
        const total = data.points.at(-1)?.distance;
        let x = null;
        if (cursor && total > 0) {
            const point = nearestByDistance(data.points, cursor.fraction * total);
            x = xKey === 'time' ? point.time : units.distance(point.distance);
            if (cursor.source !== 'chart') {
                ctx.mapMarkerListener?.(point.lat, point.lng);
            }
        } else if (cursorX.current != null && ctx.mapMarkerListener) {
            ctx.mapMarkerListener(null);
        }
        cursorX.current = x;
        chartRef.current?.draw();
    }, [cursor, data, xKey, units]);
    const cursorPlugin = useMemo(
        () => ({
            id: 'routeCursor',
            afterDatasetsDraw(chart) {
                const value = cursorX.current;
                if (value == null) {
                    return;
                }
                const x = chart.scales.x.getPixelForValue(value);
                const { top, bottom, left, right } = chart.chartArea;
                if (x < left || x > right) {
                    return;
                }
                const c = chart.ctx;
                c.save();
                c.strokeStyle = CURSOR_LINE_COLOR;
                c.lineWidth = 1.5;
                c.beginPath();
                c.moveTo(x, top);
                c.lineTo(x, bottom);
                c.stroke();
                c.restore();
            },
        }),
        []
    );

    const [elevationDialog, setElevationDialog] = useState(false);
    function recalculateWithTerrain() {
        TracksManager.getTrackWithAnalysis(TracksManager.GET_SRTM_DATA, ctx, setLoading).then((answer) => {
            if (answer) {
                applyAnalysisAnswer(ctx, answer);
            }
        });
    }

    if (data.points.length < 2) {
        return null;
    }

    const pickers = (
        <>
            <AxisPicker
                id="se-track-chart-y"
                value={yKey}
                options={yOptions.map((o) => o.join('/'))}
                title={yTitle}
                onChange={setYChoice}
            />
            <AxisPicker id="se-track-chart-x" value={xKey} options={xOptions} title={xTitle} onChange={setXChoice} />
        </>
    );
    const recalc = (
        <Button
            id="se-track-chart-recalculate-elevation"
            disabled={loading}
            onClick={() => setElevationDialog(true)}
            sx={{ textTransform: 'none', fontSize: 15, justifyContent: 'flex-start', px: variant === 'card' ? 0 : 1 }}
        >
            {t('web:recalculate_elevation')}
        </Button>
    );
    const elevation = elevationDialog && (
        <GetElevationDialog onClose={() => setElevationDialog(false)} onTerrain={recalculateWithTerrain} />
    );
    const zoomControls = view && (
        <Box
            id="se-track-chart-zoom"
            sx={{
                position: 'absolute',
                top: 0,
                right: 40,
                display: 'flex',
                background: 'rgba(255, 255, 255, 0.9)',
                borderRadius: '16px',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)',
                '& .MuiIconButton-root': { p: '4px' },
            }}
        >
            <MuiTooltip title={t('shared_string_previous')}>
                <span>
                    <IconButton id="se-track-chart-zoom-left" disabled={view.min <= 0} onClick={() => pan(-1)}>
                        <ChevronLeft fontSize="small" />
                    </IconButton>
                </span>
            </MuiTooltip>
            <MuiTooltip title={t('shared_string_reset')}>
                <IconButton id="se-track-chart-zoom-reset" onClick={() => setView(null)}>
                    <ZoomOutMap fontSize="small" />
                </IconButton>
            </MuiTooltip>
            <MuiTooltip title={t('shared_string_next')}>
                <span>
                    <IconButton id="se-track-chart-zoom-right" disabled={view.max >= xMax} onClick={() => pan(1)}>
                        <ChevronRight fontSize="small" />
                    </IconButton>
                </span>
            </MuiTooltip>
        </Box>
    );
    const chart = (
        <Box sx={{ position: 'relative', width: width ?? '100%', height, cursor: 'crosshair' }}>
            {zoomControls}
            <Chart
                type="line"
                ref={chartRef}
                data={graphData}
                options={options}
                plugins={[cursorPlugin]}
                onMouseLeave={() => {
                    ctx.mapMarkerListener?.(null);
                    emitRouteCursor(null, 'chart');
                }}
            />
        </Box>
    );

    if (variant === 'card') {
        return (
            <Box id="se-track-chart" sx={{ py: 1 }}>
                <Box sx={{ display: 'flex', gap: 1, mb: 1, '& > *': { flex: 1, minWidth: 0 } }}>{pickers}</Box>
                {chart}
                <Divider sx={{ mt: 1 }} />
                {recalc}
                {elevation}
            </Box>
        );
    }
    return (
        <Box id="se-track-chart" sx={{ display: 'flex', height: '100%' }}>
            <Box sx={{ width: 200, flex: 'none', display: 'flex', flexDirection: 'column', gap: 1, p: 1.5 }}>
                {pickers}
                {recalc}
            </Box>
            <Box sx={{ flex: 1, minWidth: 0, p: '10px' }}>{chart}</Box>
            {elevation}
        </Box>
    );
}

// the pill button of iOS (cellButtonBg, active text, chevron.up.chevron.down)
function AxisPicker({ id, value, options, title, onChange }) {
    return (
        <Select
            id={id}
            value={value ?? ''}
            onChange={(e) => onChange(e.target.value)}
            IconComponent={UnfoldMore}
            renderValue={(v) => title(v)}
            variant="standard"
            disableUnderline
            sx={{
                height: 36,
                borderRadius: '18px',
                background: 'var(--svg-icon-color-bg, #f0f2f5)',
                color: 'var(--selected-color)',
                fontSize: 15,
                px: 2,
                '& .MuiSelect-select': { py: 0, pr: '28px !important', background: 'transparent !important' },
                '& .MuiSelect-icon': { color: 'var(--selected-color)', right: 10, fontSize: 18 },
            }}
        >
            {options.map((o) => (
                <MenuItem key={o} value={o} id={`${id}-${o.replace('/', '-')}`}>
                    {title(o)}
                </MenuItem>
            ))}
        </Select>
    );
}

function valueOf(p, key, units) {
    if (key === 'altitude') {
        return p.elevation == null ? null : units.elevation(p.elevation);
    }
    if (key === 'speed') {
        return p.speed == null ? null : units.speed(p.speed);
    }
    return p.slope;
}

function roundTick(v) {
    return Math.round(v * 100) / 100;
}

function hhmm(seconds) {
    const total = Math.round(seconds / 60);
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}
