import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Box, Button, Divider, ListItemText, MenuItem, Typography } from '@mui/material';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import AppContext from '../../../context/AppContext';
import {
    applySrtmElevation,
    eligibleToApplySrtm,
    getAllPoints,
    prepareDesc,
} from '../../../manager/track/TracksManager';
import { applyAnalysisAnswer } from '../../../context/TracksRoutingCache';
import { convertMeters } from '../../../menu/settings/units/UnitsConverter';
import { getDistance } from '../../../util/Utils';
import ThickDivider from '../../../frame/components/dividers/ThickDivider';
import { codeToString, getIconByTurnDescription } from './TurnsTab';
import LoginContext from '../../../context/LoginContext';
import GetElevationDialog from '../../../graph/mapGraph/GetElevationDialog';
import { focusTrackTurn, parseLanes, showTrackTurns, trackTurnsShownFor } from '../../../map/layers/TrackTurnsLayer';
import { AttachPreviewBox, StatsRow } from './PlanRouteAnalyzeTab';
import {
    formatAltitude,
    formatDistance,
    formatDuration,
    formatHms,
    formatSpeed,
    routeStats,
    timeItems,
    trackTimes,
} from './planRouteStats';

const ACTIVITY_KEY = 'osmand:activity';

// PROTOTYPE #3480: Overview of a local track opened without the editor, in the order of the Android track menu
// (TrackMenuFragment): statistics, Description, Information (activity and tags), General (created on), then the
// Turn-by-turn (former Turns tab). Graphs are in the Track and Analyze tabs.
export default function LocalTrackOverview() {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();
    const track = ctx.selectedGpxFile;

    // auto-srtm, as GeneralInfo does for the other tracks
    useEffect(() => {
        if (eligibleToApplySrtm({ track })) {
            const copy = { ...track };
            ctx.setSelectedGpxFile((o) => ({ ...o, isSrtmApplied: true }));
            applySrtmElevation({ track: copy, setLoading: () => {} }).then((ok) => applyAnalysisAnswer(ctx, ok));
        }
    }, [track?.name, track?.analysis]);

    const times = useMemo(() => trackTimes(track), [track?.points]);

    const desc = prepareDesc(track?.metaData?.desc ?? track?.description ?? null);
    const meta = track?.metaData ?? {};
    const tags = Object.entries(meta.ext?.extensions ?? {}).filter(([k, v]) => k !== ACTIVITY_KEY && v != null);
    const activity = meta.ext?.extensions?.[ACTIVITY_KEY];
    const created = meta.ext?.time ?? meta.time;
    const dateTime = (ms) =>
        new Date(ms).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }).replace(',', '');

    const information = [
        meta.name && meta.name !== track?.name && { key: 'name', label: t('shared_string_name'), value: meta.name },
        activity && {
            key: 'activity',
            label: t('web:shared_string_activity'),
            value: t(`web:activity_${activity}`, activity),
        },
        ...tags.map(([k, v]) => ({ key: `tag-${k}`, label: k.replace(/^osmand:/, ''), value: String(v) })),
    ].filter(Boolean);

    return (
        <Box id="se-local-track-overview" sx={{ mx: -3, mt: -3 }}>
            <Stats track={track} times={times} dateTime={dateTime} />
            {desc && (
                <Card id="se-local-track-description" title={t('shared_string_description')}>
                    <Typography
                        component="div"
                        sx={{ px: 2, pb: 2, fontSize: 14, maxHeight: 200, overflowY: 'auto', wordBreak: 'break-word' }}
                        dangerouslySetInnerHTML={{ __html: desc.replaceAll('target="_self"', 'target="_blank"') }}
                    />
                </Card>
            )}
            {information.length > 0 && (
                <Card id="se-local-track-information" title={t('web:external_device_details_information')}>
                    <Rows rows={information} />
                </Card>
            )}
            {created && (
                <Card id="se-local-track-general" title={t('general_settings')}>
                    <Rows rows={[{ key: 'created', label: t('web:created_on'), value: dateTime(created) }]} />
                </Card>
            )}
            <TurnsSection track={track} />
        </Box>
    );
}

// six cells as the Analyze stats card; Start time / End time / Duration when the points carry time (Android)
function Stats({ track, times, dateTime }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();
    const s = routeStats(track);
    // a recording has no route legs: its moving time and speed come from the point times
    const timeInMotion = s.timeInMotion ?? times?.moving ?? null;
    const avgSpeed = s.avgSpeed ?? times?.speed ?? null;
    const items = [
        { key: 'distance', value: formatDistance(ctx, t, s.distance), label: t('web:shared_string_distance') },
        { key: 'time-in-motion', value: formatHms(timeInMotion), label: t('moving_time') },
        { key: 'avg-speed', value: formatSpeed(ctx, t, avgSpeed), label: t('web:average_speed') },
        { key: 'uphill', value: formatAltitude(ctx, t, s.uphill), label: t('shared_string_uphill') },
        { key: 'downhill', value: formatAltitude(ctx, t, s.downhill), label: t('shared_string_downhill') },
        {
            key: 'altitude-range',
            value:
                s.altMin == null
                    ? '–'
                    : `${Math.round(convertMeters(s.altMin, ctx.unitsSettings.len))}–${formatAltitude(ctx, t, s.altMax)}`,
            label: t('web:altitude_range'),
        },
    ];
    const timeRow = timeItems(times, t);
    return (
        <Box id="se-track-overview-stats">
            <StatsRow items={items.slice(0, 3)} />
            <Divider sx={{ mx: 2 }} />
            <StatsRow items={items.slice(3)} />
            {timeRow && (
                <>
                    <Divider sx={{ mx: 2 }} />
                    <StatsRow items={timeRow} />
                </>
            )}
        </Box>
    );
}

function Card({ id, title, children }) {
    return (
        <Box id={id}>
            <ThickDivider mt={'0px'} mb={'0px'} />
            <Typography sx={{ px: 2, pt: 2, pb: 1, fontSize: 16, fontWeight: 500 }}>{title}</Typography>
            {children}
        </Box>
    );
}

// Android createItemRow: the value, its title below
function Rows({ rows }) {
    return rows.map((row, i) => (
        <React.Fragment key={row.key}>
            {i > 0 && <Divider sx={{ mx: 2 }} />}
            <Box id={`se-local-track-${row.key}`} sx={{ px: 2, py: 1 }}>
                <Typography sx={{ fontSize: 15, wordBreak: 'break-word' }}>{row.value}</Typography>
                <Typography sx={{ fontSize: 13, color: 'var(--text-secondary)' }}>{row.label}</Typography>
            </Box>
        </React.Fragment>
    ));
}

// the turns of the track as the Android route directions (RouteDirectionsCard): the distance and time from the
// start, the turn, the distance and time to the next turn, "Turn left and go" + the street. Expanding it shows them on the map.
// A track without turns offers Attach to roads; its result (preview / saved) gives the turns until it is discarded.
// attachBox: false where the tab already shows the attach Save / Discard (Analyze)
export function TurnsSection({ track, attachBox = true }) {
    const ctx = useContext(AppContext);
    const { isProAccount } = useContext(LoginContext);
    const { t } = useTranslation();
    // expanded = the turns are on the map, collapsed = hidden
    const [open, setOpen] = useState(trackTurnsShownFor(track?.name));
    const [attach, setAttach] = useState(false);
    const [focused, setFocused] = useState(null);
    const attached =
        ctx.attachRoads?.trackName === track?.name && ['preview', 'saved'].includes(ctx.attachRoads?.phase)
            ? ctx.attachRoads
            : null;
    const turns = useMemo(
        () =>
            attached
                ? trackTurns({ points: attached.points }, attached.routeTypes, t)
                : trackTurns(track, track?.routeTypes, t),
        [track?.points, attached, t]
    );

    useEffect(() => {
        if (open && turns.items.length > 0) {
            showTrackTurns({
                trackName: track.name,
                turns: turns.items.map((turn) => ({ ...turn, next: nextText(ctx, t, turn) })),
            });
        } else if (trackTurnsShownFor(track?.name)) {
            showTrackTurns(null);
        }
    }, [open, turns]);

    useEffect(() => {
        if (attached?.phase === 'preview') {
            setOpen(true);
        }
    }, [attached?.phase]);

    function attachToRoads() {
        if (!isProAccount()) {
            ctx.setOpenProFeatures({ type: 'roads' });
            return;
        }
        setAttach(true);
    }

    return (
        <Box id="se-overview-turns-section">
            <ThickDivider mt={'0px'} mb={'0px'} />
            <MenuItem id="se-overview-turns" onClick={() => setOpen(!open)} sx={{ px: 2, py: 1.5 }}>
                <ListItemText primaryTypographyProps={{ fontSize: 16, fontWeight: 500 }}>
                    {t('web:step_by_step')}
                </ListItemText>
                {turns.items.length > 0 && (
                    <Typography sx={{ fontSize: 14, color: 'var(--text-secondary)', mr: 1 }}>
                        {turns.items.length}
                    </Typography>
                )}
                {open ? <ExpandLess /> : <ExpandMore />}
            </MenuItem>
            {attachBox && open && attached?.phase === 'preview' && <AttachPreviewBox attached={attached} />}
            {open && turns.items.length === 0 && (
                <Box id="se-overview-turns-empty" sx={{ px: 2, pb: 2 }}>
                    <Typography sx={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                        {t('web:attach_gpx_desc')}
                    </Typography>
                    <Button
                        id="se-overview-turns-attach"
                        onClick={attachToRoads}
                        sx={{ textTransform: 'none', fontSize: 15, px: 0, mt: 0.5 }}
                    >
                        {t('web:attach_gpx_title')}
                    </Button>
                </Box>
            )}
            {open && turns.items.length > 0 && (
                <>
                    <Divider />
                    {turns.items.map((turn, i) => (
                        <TurnRow
                            key={i}
                            turn={turn}
                            selected={i === focused}
                            onClick={() => {
                                setFocused(i);
                                focusTrackTurn(i);
                            }}
                        />
                    ))}
                    <TurnRow
                        turn={{
                            description: t('web:arrived_at_destination'),
                            at: turns.end,
                            atTime: turns.endTime,
                            finish: true,
                            ...turns.endPoint,
                        }}
                        last
                    />
                </>
            )}
            {attach && <GetElevationDialog roadsOnly onClose={() => setAttach(false)} onTerrain={() => {}} />}
        </Box>
    );
}

// to the next turn: "162 m • 2 min." (no "<1 min.")
function nextText(ctx, t, turn) {
    return [turn.distance > 0 && formatDistance(ctx, t, turn.distance), turn.time >= 60 && formatDuration(t, turn.time)]
        .filter(Boolean)
        .join(' • ');
}

// Android route_info_list_item, narrowed for the menu: [from the start: distance / time] [turn] [text, then the
// distance / time to the next turn and the lanes]
function TurnRow({ turn, last = false, onClick, selected = false }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();
    const { icon } = getIconByTurnDescription({ description: turn.iconKey ?? '', finish: !!turn.finish });
    const blue = { fontSize: 13, color: 'var(--selected-color)', whiteSpace: 'nowrap', lineHeight: 1.4 };
    const next = nextText(ctx, t, turn);
    return (
        <>
            <MenuItem
                className="se-overview-turn"
                onClick={onClick}
                selected={selected}
                sx={{ px: 1.5, py: 0.75, gap: 1, alignItems: 'center', whiteSpace: 'normal' }}
                onMouseEnter={() => turn.lat != null && ctx.mapMarkerListener(turn.lat, turn.lng)}
                onMouseLeave={() => ctx.mapMarkerListener(null)}
            >
                <Box sx={{ width: 58, flex: 'none' }}>
                    <Typography sx={blue}>{formatDistance(ctx, t, turn.at)}</Typography>
                    {turn.atTime >= 60 && <Typography sx={blue}>{formatDuration(t, turn.atTime)}</Typography>}
                </Box>
                <Box sx={{ display: 'flex', color: 'var(--selected-color)', '& svg': { fontSize: 24 } }}>{icon}</Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography sx={{ fontSize: 14, lineHeight: 1.3, wordBreak: 'break-word' }}>
                        {turn.description}
                    </Typography>
                    {(next || turn.lanes) && (
                        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', columnGap: 1 }}>
                            {next && <Typography sx={blue}>{next}</Typography>}
                            {turn.lanes && <TurnLanes lanes={turn.lanes} />}
                        </Box>
                    )}
                </Box>
            </MenuItem>
            {!last && <Divider />}
        </>
    );
}

// Android LanesDrawable: one arrow per lane (its secondary turn lighter on top), the lanes to take blue
export function TurnLanes({ lanes }) {
    return (
        <Box
            className="se-turn-lanes"
            sx={{
                display: 'inline-flex',
                gap: '2px',
                my: '2px',
                p: '1px 2px',
                borderRadius: '4px',
                background: '#eef0f3',
            }}
        >
            {parseLanes(lanes).map(({ active, turns }, i) => {
                const iconOf = (code) =>
                    getIconByTurnDescription({ description: codeToString(code), finish: false }).icon;
                return (
                    <Box
                        key={i}
                        sx={{
                            position: 'relative',
                            display: 'flex',
                            color: active ? 'var(--selected-color)' : '#9e9e9e',
                            '& svg': { fontSize: 16 },
                        }}
                    >
                        {iconOf(turns[0])}
                        {turns[1] && (
                            <Box sx={{ position: 'absolute', left: 0, top: 0, display: 'flex', opacity: 0.45 }}>
                                {iconOf(turns[1])}
                            </Box>
                        )}
                    </Box>
                );
            })}
        </Box>
    );
}

// Android RouteCalculationResult.toString(TurnType, shortName) + RoutingHelperUtils.formatStreetName
function turnText(turnType, street, t) {
    const exit = /^RN[DL]B(\d+)/.exec(turnType)?.[1];
    const keys = {
        C: 'route_head',
        TSLL: 'route_tsll',
        TL: 'route_tl',
        TSHL: 'route_tshl',
        TSLR: 'route_tslr',
        TR: 'route_tr',
        TSHR: 'route_tshr',
        TU: 'route_tu',
        TRU: 'route_tu',
        KL: 'route_kl',
        KR: 'route_kr',
    };
    const base = exit
        ? t('web:route_roundabout_short', { exit })
        : keys[turnType]
          ? t(`web:${keys[turnType]}`)
          : codeToString(turnType);
    return `${base} ${street}`.trim();
}

function streetOf(ext, routeTypes, t) {
    const tags = {};
    String(ext?.names ?? '')
        .split(',')
        .filter((i) => i !== '')
        .forEach((i) => {
            const rt = routeTypes?.[Number(i)];
            if (rt?.tag && rt.value && !tags[rt.tag]) {
                tags[rt.tag] = rt.value;
            }
        });
    const parts = [];
    tags.ref && parts.push(...tags.ref.split(';'));
    tags.name && parts.push(tags.name);
    tags.destination && parts.push(`${t('web:towards')} ${tags.destination.split(';').join(', ')}`);
    return parts.join(' ');
}

// turns of the routed legs (segment.ext.turnType) with their place and time along the track; the time comes from
// segmentTime of the legs, else from their speed
function trackTurns(track, routeTypes, t) {
    const items = [];
    let total = 0;
    let time = 0;
    let prev = null;
    let speed = null;
    (track?.points ?? []).forEach((p) =>
        (p.geometry?.length ? p.geometry : [p]).forEach((g) => {
            const lng = g.lng ?? g.lon;
            if (prev && g.lat != null) {
                const d = getDistance(prev.lat, prev.lng, g.lat, lng);
                total += d;
                time += speed > 0 ? d / speed : 0;
            }
            if (g.lat != null) {
                prev = { lat: g.lat, lng };
            }
            const ext = g.segment?.ext;
            const legSpeed = Number(ext?.speed);
            if (legSpeed > 0) {
                speed = legSpeed;
            }
            if (ext?.turnType) {
                items.push({
                    lat: g.lat,
                    lng,
                    iconKey: codeToString(ext.turnType),
                    description: turnText(ext.turnType, streetOf(ext, routeTypes, t), t),
                    lanes: ext.turnLanes ?? null,
                    at: total,
                    atTime: time,
                });
            }
        })
    );
    items.forEach((turn, i) => {
        turn.distance = (items[i + 1]?.at ?? total) - turn.at;
        turn.time = (items[i + 1]?.atTime ?? time) - turn.atTime;
    });
    return { items, end: total, endTime: time, endPoint: prev ?? {} };
}
