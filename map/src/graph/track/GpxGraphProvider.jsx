import React, { useContext, useEffect, useMemo, useState } from 'react';
import GpxGraph from './GpxGraph';
import AppContext from '../../context/AppContext';
import { equalsPoints, getAllPoints, getTrackPoints, withEditedPoints } from '../../manager/track/TracksManager';
import isEmpty from 'lodash-es/isEmpty';
import isEqual from 'lodash-es/isEqual';
import pick from 'lodash-es/pick';
import { Box, Button, Chip, Divider, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import AttachRoadsPanel, { AttachRoadsIcon } from './AttachRoadsPanel';
import { seleniumUpdateActivity } from '../../util/Utils';
import { ELEVATION, ELEVATION_SRTM, SLOPE, SPEED } from '../GraphManager';
import { trackProfile } from '../model/profile';
import { computeSlopes } from '../model/slopes';
import { roadAttributeCharts, roadAttributeRuns } from './roadAttributes';
import { useGraphUnits } from '../../util/hooks/useGraphUnits';

const DEFAULT_VISIBILITY = { [ELEVATION]: true, [ELEVATION_SRTM]: true, [SPEED]: false, [SLOPE]: false };
const KEPT_FOR_ANOTHER_TRACK = [SPEED, SLOPE];

const LOCKED_ATTRS = ['roadClass', 'surface', 'smoothness'];
const SERIES_LABEL = {
    [ELEVATION]: 'Elevation',
    [ELEVATION_SRTM]: 'Elevation (Satellite)',
    [SPEED]: 'Speed',
    [SLOPE]: 'Slope',
};

const GpxGraphProvider = ({ width, pickedChart }) => {
    const ctx = useContext(AppContext);

    const units = useGraphUnits();
    const { t } = useTranslation();
    const [attachOpen, setAttachOpen] = useState(false);
    const [selectedAttr, setSelectedAttr] = useState(null);

    const [data, setData] = useState(null);
    const [choices, setChoices] = useState({ trackName: null, values: {} });
    const [roadPoints, setRoadPoints] = useState(null);
    const [routeTypes, setRouteTypes] = useState(null);

    function getRoadPoints(pointsFromTracks) {
        let points = !isEmpty(ctx.selectedGpxFile.points) ? getAllPoints(ctx.selectedGpxFile.points) : pointsFromTracks;
        if (!isEmpty(points) && points[0].segment && !equalsPoints(points, roadPoints)) {
            setRoadPoints(points);
        } else if (isEmpty(points) || points[0].segment === undefined) {
            setRoadPoints(null);
        }
        return points ? points : [];
    }

    //get changed track data
    useEffect(() => {
        if (!ctx.selectedGpxFile) {
            setData(null);
            setRoadPoints(null);
            return;
        }
        const track = withEditedPoints(ctx.selectedGpxFile);
        const points = getTrackPoints(track);
        getRoadPoints(points);
        setRouteTypes(ctx.selectedGpxFile.routeTypes);
        if (isEmpty(points)) {
            setData(null);
            return;
        }
        const pointsChanged = !equalsPoints(points, data?.points);
        const available = availableSeries(ctx.selectedGpxFile.analysis);
        if (pointsChanged || !isEqual(available, data?.available)) {
            setData({ track, points, available });
        }
        if (ctx.selectedGpxFile.name !== choices.trackName) {
            setChoices((prev) => ({
                trackName: ctx.selectedGpxFile.name,
                values: pointsChanged ? pick(prev.values, KEPT_FOR_ANOTHER_TRACK) : prev.values,
            }));
        }
    }, [ctx.selectedGpxFile]);

    useEffect(() => {
        if (data) {
            seleniumUpdateActivity();
        }
    }, [data]);

    const visible = useMemo(() => {
        const result = {};
        data?.available.forEach((key) => {
            result[key] = choices.values[key] ?? DEFAULT_VISIBILITY[key];
        });

        return result;
    }, [data, choices.values]);

    const profile = useMemo(() => (isEmpty(data?.available) ? null : trackProfile(data.track)), [data]);

    const slopes = useMemo(
        () => (profile && data.available.includes(ELEVATION) ? computeSlopes(profile) : null),
        [data, profile]
    );

    const attached = ctx.attachRoads?.trackName === ctx.selectedGpxFile?.name ? ctx.attachRoads : null;
    const effPoints = attached?.points ?? roadPoints;
    const effTypes = attached?.routeTypes ?? routeTypes;

    const attrRuns = useMemo(() => {
        if (Array.isArray(effPoints) && effPoints.length > 0 && effTypes) {
            return roadAttributeRuns(effPoints, effTypes, attached ? null : slopes);
        }

        return null;
    }, [effPoints, effTypes, slopes]);

    // a stat block on Overview picks the chart that explains it
    useEffect(() => {
        if (pickedChart?.key && data?.available.includes(pickedChart.key)) {
            setChoices((prev) => ({
                ...prev,
                values: Object.fromEntries(data.available.map((k) => [k, k === pickedChart.key])),
            }));
        }
    }, [pickedChart]);

    const attrGraphData = useMemo(() => attrRuns && roadAttributeCharts(attrRuns, units.distance), [attrRuns, units]);
    const attrNames = attrGraphData
        ? Object.keys(attrGraphData).filter((name) => {
              const sets = attrGraphData[name].datasets;
              return sets.length > 0 && sets.length <= 500 && !(sets.length < 2 && sets[0]?.label === 'Undefined');
          })
        : [];
    const shownAttr = attrNames.includes(selectedAttr)
        ? selectedAttr
        : attrNames.includes('surface')
          ? 'surface'
          : attrNames[0];
    const hasRoadData = attrNames.length > 0;

    function toggle(key) {
        setChoices((prev) => ({ ...prev, values: { ...prev.values, [key]: !visible[key] } }));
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
    const lockedSx = {
        height: 30,
        fontSize: 13,
        borderRadius: '40px',
        background: '#fff',
        color: '#727272',
        border: '1px dashed #bdbdbd',
    };

    return (
        <>
            {profile && <Divider sx={{ mt: '3px', mb: '12px' }} />}
            {profile && (
                <Typography sx={{ fontSize: 16, fontWeight: 500, mb: 1 }} id="se-track-graphs-title">
                    Graphs
                </Typography>
            )}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 1 }}>
                {Object.entries(visible).map(([key, checked]) => (
                    <Chip
                        key={key}
                        id={`se-graph-${key}`}
                        label={SERIES_LABEL[key] ?? key}
                        onClick={() => toggle(key)}
                        sx={chipSx(checked)}
                    />
                ))}
            </Box>
            {profile && Object.values(visible).some(Boolean) && (
                <GpxGraph
                    profile={profile}
                    slopes={slopes}
                    attrGraphData={attrGraphData}
                    visible={visible}
                    width={width}
                    shownAttrs={[]}
                />
            )}
            {profile && (
                <>
                    <Divider sx={{ mt: 2, mb: 1.5 }} />
                    <Typography sx={{ fontSize: 16, fontWeight: 500, mb: 1 }} id="se-road-data-title">
                        Road data
                        {attached && (
                            <Typography component="span" sx={{ fontSize: 13, color: 'var(--text-secondary)', ml: 1 }}>
                                attached · {attached.profile}
                            </Typography>
                        )}
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 1 }}>
                        {hasRoadData
                            ? attrNames.map((name) => (
                                  <Chip
                                      key={name}
                                      id={`se-attr-chip-${name}`}
                                      label={t(`routeInfo_${name}_name`)}
                                      onClick={() => setSelectedAttr(name)}
                                      sx={chipSx(name === shownAttr)}
                                  />
                              ))
                            : LOCKED_ATTRS.map((name) => (
                                  <Chip
                                      key={name}
                                      id={`se-attr-chip-${name}`}
                                      icon={<AttachRoadsIcon style={{ width: 14, height: 14, fill: '#9e9e9e' }} />}
                                      label={t(`routeInfo_${name}_name`)}
                                      onClick={() => setAttachOpen(true)}
                                      sx={lockedSx}
                                  />
                              ))}
                    </Box>
                    {hasRoadData && shownAttr && (
                        <GpxGraph
                            profile={profile}
                            slopes={slopes}
                            attrGraphData={attrGraphData}
                            visible={{}}
                            width={width}
                            shownAttrs={[shownAttr]}
                            attrOnly
                        />
                    )}
                    {!hasRoadData && !attachOpen && (
                        <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start', py: 1 }}>
                            <AttachRoadsIcon style={{ width: 24, height: 24, fill: '#727272', flex: 'none' }} />
                            <Box>
                                <Typography sx={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                                    This track has no road data. Attach it to roads to get road type, surface and
                                    smoothness.
                                </Typography>
                                <Button
                                    id="se-attach-roads-open"
                                    variant="contained"
                                    disableElevation
                                    sx={{
                                        mt: 1,
                                        background: '#deebff',
                                        color: 'var(--selected-color)',
                                        '&:hover': { background: '#cfe1ff' },
                                    }}
                                    onClick={() => setAttachOpen(true)}
                                >
                                    Attach to the roads
                                </Button>
                            </Box>
                        </Box>
                    )}
                    {attachOpen && <AttachRoadsPanel onClose={() => setAttachOpen(false)} />}
                    {attached && attached.phase === 'preview' && (
                        <Box
                            id="se-attach-preview"
                            sx={{ mt: 1.5, p: 1.5, borderRadius: '4px', background: '#deebff' }}
                        >
                            <Typography sx={{ fontSize: 14, fontWeight: 600 }}>
                                Attached to roads ({attached.profile}) — not saved
                            </Typography>
                            <Box
                                sx={{
                                    display: 'flex',
                                    gap: 1,
                                    mt: 1,
                                    '& .MuiButton-root': { textTransform: 'none', fontSize: 14 },
                                }}
                            >
                                <Button
                                    variant="contained"
                                    disableElevation
                                    id="se-attach-save"
                                    onClick={() => ctx.setAttachRoads({ ...attached, phase: 'saved' })}
                                >
                                    Save
                                </Button>
                                <Button
                                    sx={{ background: '#fff', whiteSpace: 'nowrap' }}
                                    onClick={() => ctx.setAttachRoads({ ...attached, phase: 'saved' })}
                                >
                                    Save as new track
                                </Button>
                                <Button color="inherit" id="se-attach-discard" onClick={() => ctx.setAttachRoads(null)}>
                                    Discard
                                </Button>
                            </Box>
                        </Box>
                    )}
                </>
            )}
        </>
    );
};

function availableSeries(analysis) {
    return [
        analysis?.hasElevationData && ELEVATION,
        analysis?.srtmAnalysis && ELEVATION_SRTM,
        analysis?.hasSpeedData && SPEED,
        analysis?.hasElevationData && SLOPE,
    ].filter(Boolean);
}

export default GpxGraphProvider;
