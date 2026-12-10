import { GLOBAL_GRAPH_HEIGHT_SIZE, MAIN_MENU_MIN_SIZE, MENU_INFO_OPEN_SIZE } from '../../manager/GlobalManager';
import { GRAPH_Z_INDEX } from '../../map/util/ZIndexes';
import { Box, Divider, Drawer, Typography } from '@mui/material';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import AppContext from '../../context/AppContext';
import { Chart } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineController,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { hasValue } from '../model/sampling';
import { analyzerProfile, trackProfile } from '../model/profile';
import { computeSlopes } from '../model/slopes';
import { useGraphUnits } from '../../util/hooks/useGraphUnits';
import { useWindowSize } from '../../util/hooks/useWindowSize';
import styles from '../../frame/frame.module.css';
import SegmentSelector from '../analyzer/SegmentSelector';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import YAxisSelector from './YAxisSelector';
import TrackChart from './TrackChart';
import debounce from 'lodash-es/debounce';
import isEmpty from 'lodash-es/isEmpty';
import annotationsPlugin from 'chartjs-plugin-annotation';
import { getLargeLengthUnit, getSmallLengthUnit, getSpeedUnit } from '../../menu/settings/units/UnitsConverter';

const MIN_GRAPH_HEIGHT = 34;
const INNER_GRAPH_HEIGHT = 150;
const INFO_BLOCK_WIDTH = 200;
export const TYPE_ANALYZER = 'analyzer';
// prototype #3479/#3480: the open track (view or Plan route) under the map, like Android/iOS "Analyze on map"
export const TYPE_TRACK = 'track';
const TRACK_COLOR = '#237bff';

function trackGraphObject(track) {
    if (!track) {
        return {};
    }
    const profile = trackProfile(track);
    if (profile.length < 2) {
        return {};
    }
    const points = profile.map((p) => ({
        lat: p.lat,
        lng: p.lng,
        ele: p.elevation ?? p.srtmElevation ?? undefined,
        speed: p.speed,
        distance: p.distance,
    }));
    return { [track.name ?? 'Track']: [{ name: track.name, points, color: TRACK_COLOR }] };
}

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineController,
    LineElement,
    Title,
    Tooltip,
    Legend,
    annotationsPlugin
);

export const Y_AXIS_OPTIONS = (t) => [
    { value: 'altitude', label: t('altitude') },
    { value: 'slope', label: t('shared_string_slope') },
    { value: 'speed', label: t('shared_string_speed') },
];

export default function GlobalGraph({ type = TYPE_ANALYZER }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();

    const chartRef = useRef(null);
    const [width] = useWindowSize();
    const units = useGraphUnits();
    const [collapsed, setCollapsed] = useState(false);

    const GRAPH_TYPES = {
        analyzer: {
            name: t('web:tracks_analyzer'),
            object: ctx.trackAnalyzer?.segments || {},
        },
        track: {
            name: ctx.selectedGpxFile?.name ?? '',
            object: type === TYPE_TRACK ? trackGraphObject(ctx.selectedGpxFile) : {},
        },
    };

    const [yAxisOption, setYAxisOption] = useState('altitude');
    const [currentGraph, setCurrentGraph] = useState(GRAPH_TYPES[type]);
    const prevSegmentsRef = useRef(currentGraph.object);
    const [segmentVisibility, setSegmentVisibility] = useState({});

    useEffect(() => {
        ctx.setGlobalGraph((prev) => ({
            ...prev,
            size: collapsed ? MIN_GRAPH_HEIGHT : GLOBAL_GRAPH_HEIGHT_SIZE,
        }));
    }, [collapsed]);

    // update graph data when new segments are loaded
    useEffect(() => {
        setSegmentVisibility((prev) => {
            if (type !== TYPE_ANALYZER) return prev;

            const initialVisibility = {};
            Object.entries(currentGraph.object).forEach(([trackName, trackSegments]) => {
                if (!prev[trackName]) {
                    initialVisibility[trackName] = trackSegments.map(() => true); // all segments are visible by default
                } else {
                    initialVisibility[trackName] = prev[trackName]; // keep the visibility of segments
                }
            });

            return initialVisibility;
        });
    }, [currentGraph.object, type]);

    useEffect(() => {
        if (type === TYPE_ANALYZER) {
            const filteredSegments = Object.entries(ctx.trackAnalyzer?.segments || {}).reduce(
                (acc, [trackName, trackSegments]) => {
                    const filtered = trackSegments.filter(
                        (segment) => !ctx.excludedSegments.has(`${segment.name} ${segment.trackInd}`)
                    );
                    if (filtered.length > 0) {
                        acc[trackName] = filtered;
                    }
                    return acc;
                },
                {}
            );
            if (prevSegmentsRef.current !== filteredSegments) {
                setCurrentGraph({ ...GRAPH_TYPES[type], object: filteredSegments });
                prevSegmentsRef.current = filteredSegments;
            }
        }
    }, [ctx.trackAnalyzer?.segments, ctx.excludedSegments]);

    useEffect(() => {
        if (type === TYPE_TRACK) {
            setCurrentGraph(GRAPH_TYPES[TYPE_TRACK]);
        }
    }, [type, ctx.selectedGpxFile]);

    useEffect(() => {
        if (ctx.graphHighlightedPoint && chartRef.current) {
            const { lat, lng } = ctx.graphHighlightedPoint;

            let closestPoint = null;
            let datasetIndex = -1;
            let pointIndex = -1;

            // Find the closest point to the highlighted point
            graphData.datasets.forEach((dataset, dIndex) => {
                dataset.data.forEach((point, pIndex) => {
                    const distance = Math.hypot(point.lat - lat, point.lng - lng);
                    if (!closestPoint || distance < closestPoint.distance) {
                        closestPoint = { ...point, distance };
                        datasetIndex = dIndex;
                        pointIndex = pIndex;
                    }
                });
            });

            // Highlight the closest point
            if (closestPoint && datasetIndex !== -1 && pointIndex !== -1) {
                const activeElements = hasValue(closestPoint) ? [{ datasetIndex, index: pointIndex }] : [];
                chartRef.current.tooltip.setActiveElements(activeElements, {
                    x: closestPoint.x,
                    y: closestPoint.y,
                });
                chartRef.current.update();
            }
        }
    }, [ctx.graphHighlightedPoint]);

    const toggleSegmentVisibility = (trackName, index) => {
        setSegmentVisibility((prev) => ({
            ...prev,
            [trackName]: prev[trackName].map((visible, i) => (i === index ? !visible : visible)),
        }));
    };

    function extractAndShorten(str) {
        if (!str) return '';
        const lastPart = str.split('/').pop();
        return lastPart.length > 15 ? lastPart.slice(0, 15) + '...' : lastPart;
    }

    const graphData = useMemo(() => {
        const datasets = [];
        let allDistances = []; // for setting x-axis limits
        if (currentGraph.object) {
            Object.entries(currentGraph.object).forEach(([trackName, trackSegments]) => {
                trackSegments.forEach((segment, index) => {
                    if (type === TYPE_ANALYZER && !segmentVisibility[trackName]?.[index]) {
                        return;
                    }
                    if (!isEmpty(segment.points)) {
                        const profile = analyzerProfile(segment.points);
                        const slopes = yAxisOption === 'slope' ? computeSlopes(profile) : null;
                        const points = profile.map((p, i) => ({
                            x: units.distance(p.distance),
                            y:
                                yAxisOption === 'altitude'
                                    ? roundTo(units.elevation(p.elevation), 10)
                                    : yAxisOption === 'speed'
                                      ? roundTo(units.speed(p.speed), 100)
                                      : roundTo(slopes?.pointSlopes[i], 100),
                            lat: p.lat,
                            lng: p.lng,
                        }));

                        const distanceValues = points.map((p) => p.x);
                        const ind = trackSegments.length > 1 ? ` (${index + 1})` : '';
                        allDistances.push(...distanceValues);

                        datasets.push({
                            name: trackName,
                            label: `${extractAndShorten(trackName)}${ind}`,
                            data: points,
                            borderColor: segment.color,
                            backgroundColor: segment.color,
                            borderWidth: 2,
                            pointRadius: points.length < 200 ? 2 : 0,
                            fill: false,
                            spanGaps: yAxisOption === 'altitude',
                        });
                    }
                });
            });
        }

        return { datasets, allDistances };
    }, [currentGraph.object, yAxisOption, segmentVisibility, units]);

    // fix tooltip for nearest points
    useEffect(() => {
        if (!chartRef.current) return;

        const chart = chartRef.current;

        chart.options.onHover = (event) => {
            if (!chartRef.current) return;

            const xValue = chart.scales.x.getValueForPixel(event.native.offsetX);
            chart.options.plugins.annotation.annotations.crosshairLine.value = xValue;

            const newActiveElements = [];

            chart.data.datasets.forEach((dataset, datasetIndex) => {
                dataset.data.forEach((point, index) => {
                    if (hasValue(point) && Math.abs(point.x - xValue) < 0.001) {
                        newActiveElements.push({ datasetIndex, index });
                    }
                });
            });

            if (newActiveElements.length > 0) {
                chart.tooltip.setActiveElements(newActiveElements, {
                    x: event.native.offsetX,
                    y: event.native.offsetY,
                });
                chart.update('none');
            }
        };
        chart.update();
    }, [graphData, yAxisOption]);

    const options = useMemo(() => {
        const minX = graphData.allDistances.length > 0 ? Math.min(...graphData.allDistances) : 0;
        const maxX = graphData.allDistances.length > 0 ? Math.max(...graphData.allDistances) : 1;

        const totalDistance = maxX - minX;

        return {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                duration: 400,
            },
            interaction: {
                mode: 'nearest',
                intersect: false,
            },
            scales: {
                x: {
                    type: 'linear',
                    min: minX,
                    max: maxX,
                    ticks: {
                        callback: (value) => {
                            return totalDistance < 1
                                ? `${units.largeToSmall(value).toFixed(0)} ${t(getSmallLengthUnit(ctx))}`
                                : `${value.toFixed(2)} ${t(getLargeLengthUnit(ctx))}`;
                        },
                        autoSkip: true,
                        maxTicksLimit: 20,
                    },
                },
                y: {
                    ticks: {
                        callback: (value) => {
                            if (yAxisOption === 'altitude') return `${value} ${t(getSmallLengthUnit(ctx))}`;
                            if (yAxisOption === 'speed') return `${value} ${t(getSpeedUnit(ctx))}`;
                            if (yAxisOption === 'slope') return `${value} %`;
                            return value;
                        },
                    },
                },
            },
            plugins: {
                legend: {
                    display: false,
                },
                tooltip: {
                    enabled: true,
                    intersect: false,
                },
                annotation: {
                    annotations: {
                        crosshairLine: {
                            type: 'line',
                            mode: 'vertical',
                            scaleID: 'x',
                            value: null,
                            borderColor: 'rgba(255, 0, 0, 0.8)',
                            borderWidth: 1,
                            borderDash: [4, 4],
                        },
                    },
                },
            },
        };
    }, [graphData, yAxisOption, units]);

    const GraphName = () => {
        return <Typography className={styles.graphTitle}>{currentGraph.name}</Typography>;
    };

    const onMouseMoveGraph = debounce((e, chartRef) => {
        if (!chartRef) {
            return;
        }
        const chart = chartRef.current;

        if (ctx.mapMarkerListener && chart._active?.length > 0) {
            // Get the mouse cursor position
            const eventX = e.nativeEvent.offsetX;
            // Search for the closest point to the mouse cursor
            const selected = chart._active.reduce((closest, current) => {
                const currentX = current.element.x;
                return !closest || Math.abs(currentX - eventX) < Math.abs(closest.element.x - eventX)
                    ? current
                    : closest;
            }, null);
            if (selected) {
                const { lat, lng } = selected.element.$context.raw;
                if (lat !== undefined && lng !== undefined) {
                    ctx.mapMarkerListener(lat, lng);
                } else {
                    hideSelectedPoint();
                }
            }
        } else {
            hideSelectedPoint();
        }
    }, 50);

    function hideSelectedPoint() {
        ctx.mapMarkerListener(null);
    }

    return (
        <>
            <Drawer
                anchor="bottom"
                variant="persistent"
                PaperProps={{
                    sx: {
                        height: collapsed ? '34px' : `${GLOBAL_GRAPH_HEIGHT_SIZE}px`,
                        width: '100%',
                        ml: `${MENU_INFO_OPEN_SIZE + MAIN_MENU_MIN_SIZE}px`,
                        boxShadow: 'none',
                        zIndex: GRAPH_Z_INDEX,
                    },
                }}
                sx={{ left: 'auto !important' }}
                open={true}
                hideBackdrop
            >
                {/* the whole title row collapses the graph, with a row hover instead of a round one;
                    the track graph has no title: the map buttons show it and the route */}
                {type !== TYPE_TRACK && (
                    <Box
                        id="se-global-graph-toggle"
                        className={styles.graphTitleBox}
                        role="button"
                        onClick={() => setCollapsed(!collapsed)}
                        sx={{ cursor: 'pointer', '&:hover': { background: 'var(--svg-icon-color-bg, #f0f2f5)' } }}
                    >
                        <Box sx={{ display: 'flex', mr: 1, color: 'var(--text-secondary)' }}>
                            {collapsed ? <ExpandMore /> : <ExpandLess />}
                        </Box>
                        <GraphName />
                    </Box>
                )}
                {type !== TYPE_TRACK && <Divider />}
                {!collapsed && type === TYPE_TRACK && (
                    <TrackChart
                        variant="bottom"
                        height={GLOBAL_GRAPH_HEIGHT_SIZE - 24}
                        width={width - MENU_INFO_OPEN_SIZE - MAIN_MENU_MIN_SIZE - INFO_BLOCK_WIDTH - 30}
                    />
                )}
                {!collapsed && type !== TYPE_TRACK && (
                    <Box sx={{ display: 'flex', height: '100%' }}>
                        <Box className={styles.graphSelector}>
                            {type === TYPE_ANALYZER && (
                                <SegmentSelector
                                    currentGraph={currentGraph}
                                    segmentVisibility={segmentVisibility}
                                    toggleSegmentVisibility={toggleSegmentVisibility}
                                />
                            )}
                            <YAxisSelector yAxisOption={yAxisOption} setYAxisOption={setYAxisOption} />
                        </Box>
                        <Box sx={{ flex: 1, padding: '10px' }}>
                            <Box
                                sx={{
                                    width: width - MENU_INFO_OPEN_SIZE - MAIN_MENU_MIN_SIZE - INFO_BLOCK_WIDTH - 10,
                                    height: INNER_GRAPH_HEIGHT,
                                }}
                            >
                                <Chart
                                    type="line"
                                    ref={chartRef}
                                    data={graphData}
                                    options={options}
                                    onMouseMove={(e) => onMouseMoveGraph(e, chartRef)}
                                    onMouseLeave={() => hideSelectedPoint()}
                                />
                            </Box>
                        </Box>
                    </Box>
                )}
            </Drawer>
        </>
    );
}

function roundTo(value, factor) {
    return Number.isFinite(value) ? Math.round(value * factor) / factor : null;
}
