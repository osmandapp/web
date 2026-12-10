import React, { useContext, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Box, Button, Divider, MenuItem, Typography } from '@mui/material';
import { ChevronRight, ExpandMore } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import isEmpty from 'lodash-es/isEmpty';
import AppContext from '../../../context/AppContext';
import TracksManager, { getAllPoints } from '../../../manager/track/TracksManager';
import { trackProfile } from '../../../graph/model/profile';
import { computeSlopes } from '../../../graph/model/slopes';
import {
    formattingSteepnessLabel,
    prepareType,
    roadAttributeCharts,
    roadAttributeRuns,
} from '../../../graph/track/roadAttributes';
import { useGraphUnits } from '../../../util/hooks/useGraphUnits';
import { useWindowSize } from '../../../util/hooks/useWindowSize';
import { convertMeters, getLargeLengthUnit } from '../../../menu/settings/units/UnitsConverter';
import TrackChart from '../../../graph/mapGraph/TrackChart';
import GetElevationDialog from '../../../graph/mapGraph/GetElevationDialog';
import { applyAnalysisAnswer } from '../../../context/TracksRoutingCache';
import { ReactComponent as DesertIcon } from '../../../assets/icons/ic_custom_desert.svg';
import { chartSource, rangeStats } from '../../../graph/mapGraph/chartSource';
import {
    CURSOR_LINE_COLOR,
    emitRouteCursor,
    useRouteCursor,
    useRouteViewport,
} from '../../../graph/mapGraph/routeCursor';
import ThickDivider from '../../../frame/components/dividers/ThickDivider';
import DividerWithMargin from '../../../frame/components/dividers/DividerWithMargin';
import {
    formatAltitude,
    formatDistance,
    formatHms,
    formatRange,
    formatSpeed,
    routeStats,
    timeItems,
    trackTimes,
} from './planRouteStats';
import local from './routepoints.module.css';
import { TurnsSection } from './LocalTrackOverview';

// PROTOTYPE #3480: Plan route "Analyze" after iOS PlanRouteAnalyzeViewController:
// the statistics card (Uphill, Downhill, Altitude range / Avg. speed, Max. speed, Time in motion) and one
// card per road attribute (bar, axis, legend; the chevron opens the legend with distances).
// The chart is under the map on desktop; on mobile it is the first card here, as in the apps.
const ATTRIBUTE_ORDER = ['roadClass', 'surface', 'smoothness', 'steepness'];

export default function PlanRouteAnalyzeTab() {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();
    const units = useGraphUnits();
    const [, , mobile] = useWindowSize();

    const track = ctx.selectedGpxFile;
    const totalStats = useMemo(() => routeStats(track), [track]);
    // while the chart is zoomed, the numbers are of the shown part
    const viewport = useRouteViewport();
    const source = useMemo(() => (viewport ? chartSource(track) : null), [viewport ? track : null]);
    const part = useMemo(() => {
        const total = source?.points.at(-1)?.distance;
        if (!viewport || !(total > 0)) {
            return null;
        }
        const range = rangeStats(source.points, viewport.from * total, viewport.to * total);
        return range && { ...range, from: viewport.from * total, to: viewport.to * total };
    }, [source, viewport]);
    const times = useMemo(() => trackTimes(track), [track?.points]);
    // a recording has no route legs: the moving time and speed of the whole track come from the point times
    const stats = part ?? {
        ...totalStats,
        timeInMotion: totalStats.timeInMotion ?? times?.moving ?? null,
        avgSpeed: totalStats.avgSpeed ?? times?.speed ?? null,
    };
    const timeRow = !part && timeItems(times, t);

    // after "Use nearby roads" the cards show the track attached to roads until it is saved or discarded
    const attached = ctx.attachRoads?.trackName === track?.name ? ctx.attachRoads : null;
    const attributes = useMemo(() => {
        const ownPoints = isEmpty(track?.points) ? [] : getAllPoints(track.points);
        const points = attached?.points ?? ownPoints;
        const routeTypes = attached?.routeTypes ?? track?.routeTypes;
        if (points.length === 0 || points[0].segment === undefined || !routeTypes) {
            return [];
        }
        const profile = trackProfile(track);
        const slopes = !attached && profile.some((p) => p.elevation != null) ? computeSlopes(profile) : null;
        const charts = roadAttributeCharts(roadAttributeRuns(points, routeTypes, slopes), units.distance);
        const names = Object.keys(charts).filter((name) => {
            const sets = charts[name].datasets;
            return sets.length > 0 && sets.length <= 500 && !(sets.length < 2 && sets[0]?.label === 'Undefined');
        });
        const rank = (name) => (ATTRIBUTE_ORDER.includes(name) ? ATTRIBUTE_ORDER.indexOf(name) : 99);
        return names.sort((a, b) => rank(a) - rank(b)).map((name) => ({ name, chart: charts[name] }));
    }, [track?.points, track?.routeTypes, attached?.points, units]);

    const statItems = [
        { key: 'uphill', value: formatAltitude(ctx, t, stats.uphill), label: t('shared_string_uphill') },
        { key: 'downhill', value: formatAltitude(ctx, t, stats.downhill), label: t('shared_string_downhill') },
        {
            key: 'altitude-range',
            value:
                stats.altMin == null
                    ? '–'
                    : `${Math.round(convertMeters(stats.altMin, ctx.unitsSettings.len))}–${formatAltitude(ctx, t, stats.altMax)}`,
            label: t('web:altitude_range'),
        },
        { key: 'avg-speed', value: formatSpeed(ctx, t, stats.avgSpeed), label: t('web:average_speed') },
        { key: 'max-speed', value: formatSpeed(ctx, t, stats.maxSpeed), label: t('shared_string_max_speed') },
        { key: 'time-in-motion', value: formatHms(stats.timeInMotion), label: t('moving_time') },
    ];

    return (
        <Box id="se-plan-route-analyze" className={local.list}>
            {mobile && (
                <>
                    <Box sx={{ px: 2 }}>
                        <TrackChart variant="card" height={130} />
                    </Box>
                    <ThickDivider mt={'0px'} mb={'0px'} />
                </>
            )}
            {!totalStats.hasEle && <NoElevationCard />}
            <Box id="se-plan-route-stats">
                {/* always there, so a zoom or its reset does not change the height (and the scroll) */}
                <Typography
                    id="se-plan-route-stats-range"
                    sx={{
                        px: 1.5,
                        pt: 1,
                        fontSize: 13,
                        color: part ? 'var(--selected-color)' : 'var(--text-secondary)',
                    }}
                >
                    {part ? formatRange(ctx, t, part.from, part.to) : formatRange(ctx, t, 0, totalStats.distance || 0)}
                </Typography>
                <StatsRow items={statItems.slice(0, 3)} />
                <Divider sx={{ mx: 2 }} />
                <StatsRow items={statItems.slice(3)} />
                {timeRow && (
                    <>
                        <Divider sx={{ mx: 2 }} />
                        <StatsRow items={timeRow} />
                    </>
                )}
            </Box>
            {attached?.phase === 'preview' && <AttachPreviewBox attached={attached} />}
            {attributes.map(({ name, chart }) => (
                <React.Fragment key={name}>
                    <ThickDivider mt={'0px'} mb={'0px'} />
                    <RoadAttributeCard name={name} chart={chart} />
                </React.Fragment>
            ))}
            {/* the track menu has it in Overview; the editor has no Overview, so it closes Analyze */}
            {ctx.createTrack?.enable && <TurnsSection track={track} attachBox={false} />}
        </Box>
    );
}

// iOS PlanRouteAnalyze "noData": no elevation yet, with the way to get it (same dialog as the chart)
function NoElevationCard() {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();
    const [dialog, setDialog] = useState(false);
    function terrain() {
        TracksManager.getTrackWithAnalysis(TracksManager.GET_SRTM_DATA, ctx, () => {}).then((answer) => {
            if (answer) {
                applyAnalysisAnswer(ctx, answer);
            }
        });
    }
    return (
        <Box id="se-plan-route-no-elevation" sx={{ px: 2, pt: 2, pb: 1 }}>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <DesertIcon style={{ width: 30, height: 30, flex: 'none', fill: '#727272' }} />
                <Box>
                    <Typography sx={{ fontSize: 16, fontWeight: 500 }}>{t('web:no_elevation_data')}</Typography>
                    <Typography sx={{ fontSize: 14, color: 'var(--text-secondary)', mt: 0.5 }}>
                        {t('web:no_elevation_data_description')}
                    </Typography>
                    <Button
                        id="se-plan-route-get-elevation"
                        onClick={() => setDialog(true)}
                        sx={{ textTransform: 'none', fontSize: 15, px: 0, mt: 0.5 }}
                    >
                        {t('web:get_elevation_data')}
                    </Button>
                </Box>
            </Box>
            {dialog && <GetElevationDialog onClose={() => setDialog(false)} onTerrain={terrain} />}
            <Divider sx={{ mt: 1 }} />
        </Box>
    );
}

// Attach to roads applied but not saved yet: Save / Discard (Analyze tab, Turn-by-turn of the track Overview)
export function AttachPreviewBox({ attached, sx }) {
    const ctx = useContext(AppContext);
    return (
        <Box id="se-attach-preview" sx={{ mx: 2, mb: 1.5, p: 1.5, borderRadius: '4px', background: '#deebff', ...sx }}>
            <Typography sx={{ fontSize: 14, fontWeight: 600 }}>
                Attached to roads ({attached.profile}) — not saved
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mt: 1, '& .MuiButton-root': { textTransform: 'none' } }}>
                <Button
                    variant="contained"
                    disableElevation
                    id="se-attach-save"
                    onClick={() => ctx.setAttachRoads({ ...attached, phase: 'saved' })}
                >
                    Save
                </Button>
                <Button color="inherit" id="se-attach-discard" onClick={() => ctx.setAttachRoads(null)}>
                    Discard
                </Button>
            </Box>
        </Box>
    );
}

export function StatsRow({ items }) {
    return (
        <Box sx={{ display: 'flex' }}>
            {items.map((item, i) => (
                <React.Fragment key={item.key}>
                    {i > 0 && <Divider orientation="vertical" flexItem sx={{ my: 2 }} />}
                    <Box
                        id={`se-plan-route-stat-${item.key}`}
                        title={`${item.label}: ${item.value}`}
                        sx={{
                            flex: 1,
                            minWidth: 0,
                            // the hover is an inset rounded box: it does not run into the dividers
                            m: 0.5,
                            px: 1,
                            py: 1,
                            borderRadius: '8px',
                            '&:hover': { background: 'var(--svg-icon-color-bg, #f0f2f5)' },
                        }}
                    >
                        <Typography noWrap sx={{ fontSize: 16, color: 'var(--selected-color)' }}>
                            {item.value}
                        </Typography>
                        <Typography noWrap sx={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                            {item.label}
                        </Typography>
                    </Box>
                </React.Fragment>
            ))}
        </Box>
    );
}

function RoadAttributeCard({ name, chart }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const cursor = useRouteCursor();
    const viewport = useRouteViewport();
    const shownRangeRef = useRef(null);

    const title = name === 'roadClass' ? t('routeInfo_road_types_name') : t(`routeInfo_${name}_name`);
    const total = chart.datasets.reduce((sum, d) => sum + Number(d.data[0] || 0), 0);
    const legend = Object.entries(chart.legend).sort((a, b) => b[1].distance - a[1].distance);
    // the part of the route shown by the zoomed track chart, in chart units
    const from = (viewport?.from ?? 0) * total;
    const to = (viewport?.to ?? 1) * total;
    const span = to - from || 1;
    const ticks = axisTicks(from, to);
    const segments = chart.datasets
        .map((d, i) => {
            const start = d.totalDist - Number(d.data[0] || 0);
            return { d, i, size: Math.min(d.totalDist, to) - Math.max(start, from) };
        })
        .filter((seg) => seg.size > 0);
    const cursorLeft = cursor ? ((cursor.fraction * total - from) / span) * 100 : null;

    // the segment under the cursor line (from this bar, another bar or the track chart)
    const activeIndex = cursor && total > 0 ? segmentAt(chart.datasets, cursor.fraction * total) : -1;
    const activeRaw = activeIndex >= 0 ? chart.datasets[activeIndex].label : null;
    // the steepness legend is keyed by formatted ranges ("-4% ➞ 0%"), the bars by the style keys
    const activeLabel = activeRaw && name === 'steepness' ? formattingSteepnessLabel(activeRaw) : activeRaw;

    function onBarMove(e) {
        const rect = e.currentTarget.getBoundingClientRect();
        const rel = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        const fraction = total > 0 ? (from + rel * span) / total : 0;
        emitRouteCursor(fraction, name);
        const i = segmentAt(chart.datasets, fraction * total);
        if (i >= 0 && shownRangeRef.current !== i) {
            shownRangeRef.current = i;
            const d = chart.datasets[i];
            const next = chart.datasets[i + 1];
            const end = d.size ? d.index + d.size : (next?.index ?? d.index);
            ctx.setTrackRange({ dist: [d.totalDist - d.data[0], d.totalDist], range: [d.index, end] });
        }
    }

    function onBarLeave() {
        shownRangeRef.current = null;
        emitRouteCursor(null, name);
        ctx.setTrackRange([]);
    }

    const dot = (color, size) => (
        <Box
            component="span"
            sx={{
                width: size,
                height: size,
                flex: 'none',
                borderRadius: '50%',
                background: color,
                border: '1px solid rgba(0, 0, 0, 0.12)',
            }}
        />
    );
    const weight = (label) => (label === activeLabel ? 600 : 400);

    return (
        <Box id={`se-road-attr-card-${name}`}>
            <MenuItem
                id={`se-road-attr-header-${name}`}
                onClick={() => setOpen(!open)}
                sx={{ px: 2, py: 1.5, '&:hover': { background: 'transparent' } }}
            >
                <Typography sx={{ flex: 1, fontSize: 18, fontWeight: 500 }}>{title}</Typography>
                {open ? (
                    <ExpandMore sx={{ color: 'var(--selected-color)' }} />
                ) : (
                    <ChevronRight sx={{ color: 'var(--selected-color)' }} />
                )}
            </MenuItem>
            <Box sx={{ px: 2 }}>
                <Box
                    id={`se-road-attr-bar-${name}`}
                    sx={{ position: 'relative', cursor: 'crosshair' }}
                    onMouseMove={onBarMove}
                    onMouseLeave={onBarLeave}
                >
                    <Box sx={{ display: 'flex', height: 24, borderRadius: '2px', overflow: 'hidden' }}>
                        {segments.map(({ d, i, size }) => (
                            <Box
                                key={i}
                                sx={{
                                    flex: 'none',
                                    width: `${(size / span) * 100}%`,
                                    minWidth: '1px',
                                    background: d.backgroundColor,
                                    opacity: activeRaw && d.label !== activeRaw ? 0.45 : 1,
                                }}
                            />
                        ))}
                    </Box>
                    {cursorLeft != null && cursorLeft >= 0 && cursorLeft <= 100 && (
                        <Box
                            sx={{
                                position: 'absolute',
                                top: -3,
                                bottom: -3,
                                left: `${cursorLeft}%`,
                                width: '2px',
                                ml: '-1px',
                                background: CURSOR_LINE_COLOR,
                                pointerEvents: 'none',
                            }}
                        />
                    )}
                </Box>
                <Box sx={{ position: 'relative', height: 20, mt: 0.5 }}>
                    {ticks.map((v, i) => (
                        <Typography
                            key={v}
                            sx={{
                                position: 'absolute',
                                left: `${((v - from) / span) * 100}%`,
                                transform: i === 0 ? 'none' : 'translateX(-50%)',
                                fontSize: 12,
                                color: 'var(--text-secondary)',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {i === 0
                                ? `${Math.round(v * 100) / 100} ${t(getLargeLengthUnit(ctx))}`
                                : Math.round(v * 100) / 100}
                        </Typography>
                    ))}
                </Box>
            </Box>
            {open ? (
                <Box id={`se-road-attr-legend-${name}`} sx={{ pb: 1 }}>
                    {legend.map(([label, value], i) => (
                        <React.Fragment key={label}>
                            <Box sx={{ display: 'flex', alignItems: 'center', minHeight: 48, px: 2, gap: 3 }}>
                                <Box sx={{ width: 24, display: 'flex', justifyContent: 'center' }}>
                                    {dot(value.color, 14)}
                                </Box>
                                <Typography sx={{ flex: 1, fontSize: 15, fontWeight: weight(label) }}>
                                    {prepareType(label)}
                                </Typography>
                                <Typography sx={{ fontSize: 15, color: 'var(--text-secondary)' }}>
                                    {formatDistance(ctx, t, value.distance)}
                                </Typography>
                            </Box>
                            {i < legend.length - 1 && <DividerWithMargin margin={'64px'} />}
                        </React.Fragment>
                    ))}
                </Box>
            ) : (
                <OneLineLegend
                    id={`se-road-attr-legend-${name}`}
                    activeLabel={activeLabel}
                    renderItem={(label, color) => (
                        <>
                            {dot(color, 12)}
                            <Typography sx={{ fontSize: 14, whiteSpace: 'nowrap' }}>{prepareType(label)}</Typography>
                        </>
                    )}
                    items={legend.map(([label, value]) => ({ label, color: value.color }))}
                />
            )}
        </Box>
    );
}

// the collapsed legend keeps one line; what does not fit fades out (the chevron opens the full list).
// The item under the cursor line is shown as is; the others fade; a cut-off one pops out on the right.
const LEGEND_FADE_PX = 24;

function OneLineLegend({ id, items, activeLabel, renderItem }) {
    const ref = useRef(null);
    const [overflows, setOverflows] = useState(false);
    const [activeHidden, setActiveHidden] = useState(false);
    useLayoutEffect(() => {
        const el = ref.current;
        if (!el) {
            return;
        }
        const check = () => setOverflows(el.scrollWidth > el.clientWidth + 1);
        check();
        const observer = new ResizeObserver(check);
        observer.observe(el);
        return () => observer.disconnect();
    }, [items.length]);
    useLayoutEffect(() => {
        const el = ref.current;
        const item = activeLabel && el ? [...el.children].find((c) => c.dataset.label === activeLabel) : null;
        // hidden only when it reaches into the fade at the end of a cut row
        const end = item ? item.offsetLeft + item.offsetWidth : 0;
        setActiveHidden(!!item && end > el.clientWidth - (overflows ? LEGEND_FADE_PX : 0));
    }, [activeLabel, overflows]);
    const active = activeHidden ? items.find((i) => i.label === activeLabel) : null;
    return (
        <Box sx={{ position: 'relative', mx: 2 }}>
            <Box
                id={id}
                ref={ref}
                sx={{
                    position: 'relative',
                    display: 'flex',
                    flexWrap: 'nowrap',
                    overflow: 'hidden',
                    columnGap: 2,
                    pt: 1,
                    pb: 2,
                    ...(overflows && {
                        maskImage: `linear-gradient(to right, #000 calc(100% - ${LEGEND_FADE_PX}px), transparent)`,
                        WebkitMaskImage: `linear-gradient(to right, #000 calc(100% - ${LEGEND_FADE_PX}px), transparent)`,
                    }),
                }}
            >
                {items.map(({ label, color }) => (
                    <Box
                        key={label}
                        data-label={label}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.75,
                            flex: 'none',
                            opacity: activeLabel && label !== activeLabel ? 0.45 : 1,
                        }}
                    >
                        {renderItem(label, color)}
                    </Box>
                ))}
            </Box>
            {active && (
                <Box
                    id={`${id}-active`}
                    sx={{
                        position: 'absolute',
                        right: -8,
                        top: 2,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.75,
                        px: 1.25,
                        py: 0.5,
                        borderRadius: '14px',
                        background: '#fff',
                        boxShadow: '0 1px 4px rgba(0, 0, 0, 0.25)',
                        pointerEvents: 'none',
                    }}
                >
                    {renderItem(active.label, active.color)}
                </Box>
            )}
        </Box>
    );
}

function segmentAt(datasets, value) {
    return datasets.findIndex((d) => value <= d.totalDist);
}

// the first value and up to 4 round steps, as the axis of the iOS bar chart ("0 km 2 4 6")
function axisTicks(from, to) {
    const range = to - from;
    if (!(range > 0)) {
        return [from];
    }
    const steps = [
        0.01, 0.02, 0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000,
    ];
    const step = steps.find((s) => range / s <= 4) ?? range / 4;
    const ticks = [Math.round(from * 1000) / 1000];
    for (let v = Math.ceil(from / step) * step; v <= to - range * 0.02; v += step) {
        if (v - from < step * 0.6) {
            continue; // too close to the first label
        }
        ticks.push(Math.round(v * 1000) / 1000);
    }
    return ticks;
}
