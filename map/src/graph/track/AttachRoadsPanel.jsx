import React, { useContext, useEffect, useRef, useState } from 'react';
import {
    Box,
    Button,
    CircularProgress,
    FormControl,
    InputLabel,
    ListItemIcon,
    MenuItem,
    Select,
    Slider,
    Typography,
} from '@mui/material';
import AppContext from '../../context/AppContext';
import { getApproximatePoints, getTrackPoints, withEditedPoints } from '../../manager/track/TracksManager';
import { ReactComponent as AttachIcon } from '../../assets/icons/ic_action_attach_track.svg';

const DEFAULT_THRESHOLD = 50; // GpxApproximator.DEFAULT_POINT_APPROXIMATION
const ACTIVITY_PROFILE = {
    skiing: 'ski',
    hiking: 'pedestrian',
    walking: 'pedestrian',
    running: 'pedestrian',
    cycling: 'bicycle',
};

export function trackRoadInput(track) {
    const points = getTrackPoints(withEditedPoints(track)) ?? [];
    const res = [];
    let prev = null;
    points.forEach((p) => {
        const lat = p.lat;
        const lng = p.lng ?? p.lon;
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
            return;
        }
        const distance = prev ? L_distance(prev, { lat, lng }) : 0;
        res.push({ lat, lng, distance });
        prev = { lat, lng };
    });
    return res;
}

function L_distance(a, b) {
    const R = 6371000;
    const dLat = ((b.lat - a.lat) * Math.PI) / 180;
    const dLng = ((b.lng - a.lng) * Math.PI) / 180;
    const x =
        Math.sin(dLat / 2) ** 2 +
        Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(x));
}

function resultRouteTypes(points) {
    return points.find((p) => p.segment?.routeTypes?.length)?.segment.routeTypes ?? null;
}

// Prototype #3479: Android GpxApproximationFragment on the web — profile, threshold distance, Cancel / Apply.
// The result is recalculated on every change and drawn on the map (AttachRoadsLayer) before Apply.
export default function AttachRoadsPanel({ onClose }) {
    const ctx = useContext(AppContext);
    const track = ctx.selectedGpxFile;
    const profiles = (ctx.trackRouter?.listProfiles?.() ?? []).filter(
        (p) => !/public|transport|train|line|osrm|rescue/i.test(p.key)
    );
    const ext = track?.metaData?.ext?.extensions ?? {};
    const activity = ext['osmand:activity'] ?? ext.activity;
    const preferred = ACTIVITY_PROFILE[activity];
    const current = ctx.trackRouter?.getProfile?.()?.profile;
    const [profile, setProfile] = useState(
        profiles.find((p) => p.key === preferred)?.key ??
            profiles.find((p) => p.key === current)?.key ??
            profiles[0]?.key
    );
    const [threshold, setThreshold] = useState(DEFAULT_THRESHOLD);
    const [calculating, setCalculating] = useState(false);
    const [error, setError] = useState(null);
    const run = useRef(0);

    useEffect(() => {
        if (!profile) {
            return;
        }
        const id = ++run.current;
        setCalculating(true);
        setError(null);
        const input = trackRoadInput(track);
        getApproximatePoints({ points: input, profile })
            .then((points) => {
                if (id !== run.current) {
                    return;
                }
                const routeTypes = resultRouteTypes(points);
                const matched = routeTypes?.some((rt) => !(rt.tag === 'highway' && rt.value === 'unmatched'));
                if (!matched) {
                    setError(`No roads matched for this profile. Try another profile.`);
                    ctx.setAttachRoads(null);
                    return;
                }
                ctx.setAttachRoads({ phase: 'setup', trackName: track.name, profile, threshold, points, routeTypes });
            })
            .finally(() => id === run.current && setCalculating(false));
    }, [profile, threshold]);

    function cancel() {
        run.current++;
        ctx.setAttachRoads(null);
        onClose();
    }

    function apply() {
        ctx.setAttachRoads((prev) => prev && { ...prev, phase: 'preview' });
        onClose();
    }

    const profileName = profiles.find((p) => p.key === profile)?.name ?? profile;

    return (
        <Box
            id="se-attach-roads-panel"
            sx={{
                mx: -3,
                mt: 1,
                mb: 2,
                px: 3,
                py: 2,
                background: '#f7f9fc',
                borderTop: '1px solid #e6e6e6',
                borderBottom: '1px solid #e6e6e6',
            }}
        >
            <Typography sx={{ fontSize: 16, fontWeight: 500, mb: 0.5 }}>Attach to the roads</Typography>
            <Typography sx={{ fontSize: 14, color: 'var(--text-secondary)', mb: 2 }}>
                Attach your track to roads to get detailed route information, including turn-by-turn instructions and
                road attributes.
            </Typography>
            <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                <InputLabel id="se-attach-profile-label">Profile</InputLabel>
                <Select
                    labelId="se-attach-profile-label"
                    id="se-attach-profile"
                    value={profile ?? ''}
                    label="Profile"
                    onChange={(e) => setProfile(e.target.value)}
                    renderValue={() => profileName}
                >
                    {profiles.map(({ key, name, icon }) => (
                        <MenuItem key={key} value={key}>
                            {icon && <ListItemIcon sx={{ minWidth: 32 }}>{icon}</ListItemIcon>}
                            {name}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography sx={{ fontSize: 14, fontWeight: 500 }}>Threshold distance</Typography>
                <Typography sx={{ fontSize: 14, color: 'var(--selected-color)', fontWeight: 500 }}>
                    {threshold} m
                </Typography>
            </Box>
            <Slider
                id="se-attach-threshold"
                size="small"
                min={0}
                max={100}
                step={5}
                value={threshold}
                onChangeCommitted={(e, v) => setThreshold(v)}
                onChange={(e, v) => setThreshold(v)}
            />
            <Typography sx={{ fontSize: 12, color: 'var(--text-secondary)', mb: 1.5 }}>
                Prototype: the server does not take the threshold yet and always uses 50 m.
            </Typography>
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    minHeight: 20,
                    mb: 1.5,
                    fontSize: 13,
                    color: error ? '#d32f2f' : 'var(--text-secondary)',
                }}
            >
                {calculating && <CircularProgress size={14} />}
                {calculating
                    ? `Calculating: ${profileName}…`
                    : error || (ctx.attachRoads ? 'Blue on the map: the track attached to roads.' : '')}
            </Box>
            <Box sx={{ display: 'flex', gap: 1.5 }}>
                <Button
                    fullWidth
                    variant="contained"
                    disableElevation
                    color="inherit"
                    id="se-attach-cancel"
                    onClick={cancel}
                >
                    Cancel
                </Button>
                <Button
                    fullWidth
                    variant="contained"
                    disableElevation
                    id="se-attach-apply"
                    disabled={calculating || !ctx.attachRoads}
                    onClick={apply}
                >
                    Apply
                </Button>
            </Box>
        </Box>
    );
}

export function AttachRoadsIcon(props) {
    return <AttachIcon {...props} />;
}
