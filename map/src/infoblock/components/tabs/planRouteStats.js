import TracksManager, { getAllPoints } from '../../../manager/track/TracksManager';
import i18n from 'i18next';
import { getDistance } from '../../../util/Utils';
import {
    convertMeters,
    convertSpeedMS,
    getLargeLengthUnit,
    getSmallLengthUnit,
    getSpeedUnit,
    LARGE_UNIT,
} from '../../../menu/settings/units/UnitsConverter';

// PROTOTYPE #3480: the numbers of iOS PlanRouteInfo / PlanRouteAnalysisData for a web track.
// The duration is the sum of the route segment times (segmentTime of the routed legs, as iOS routeDuration);
// a straight-line route has none, so it shows no time.
export function routeStats(track) {
    const a = track?.analysis ?? {};
    const points = track?.points ?? [];
    let duration = 0;
    let maxSpeed = 0;
    points.forEach((p) =>
        (p.geometry ?? []).forEach((g) => {
            const ext = g.segment?.ext;
            if (!ext) {
                return;
            }
            const time = Number(ext.segmentTime);
            if (time > 0) {
                duration += time;
            }
            const speed = Number(ext.speed);
            if (speed > maxSpeed) {
                maxSpeed = speed;
            }
        })
    );
    const distance = points.at(-1)?.distanceTotal ?? a.totalDistance ?? 0;
    const hasEle = !!a.hasElevationData && a.minElevation !== TracksManager.NAN_MARKER;

    return {
        distance,
        duration,
        hasEle,
        uphill: hasEle ? a.diffElevationUp : null,
        downhill: hasEle ? a.diffElevationDown : null,
        altMin: hasEle ? a.minElevation : null,
        altMax: hasEle ? a.maxElevation : null,
        avgSpeed: duration > 0 && distance > 0 ? distance / duration : null,
        maxSpeed: maxSpeed > 0 ? maxSpeed : null,
        timeInMotion: duration > 0 ? duration : null,
    };
}

// OAOsmAndFormatter.getFormattedDuration: "1 h 5 min.", "32 min.", "<1 min."
export function formatDuration(t, seconds) {
    const total = Math.floor(seconds);
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor(total / 60) % 60;
    const min = t('web:int_min');
    if (hours > 0) {
        return minutes > 0 ? `${hours} ${t('web:int_hour')} ${minutes} ${min}` : `${hours} ${t('web:int_hour')}`;
    }
    return minutes > 0 ? `${minutes} ${min}` : `<1 ${min}`;
}

// as PointsTab: metres below 1 km, else 2 digits
export function formatDistance(ctx, t, m) {
    if (m == null || Number.isNaN(m)) {
        return '–';
    }
    if (Math.abs(m) < 1000) {
        return `${Math.round(convertMeters(m, ctx.unitsSettings.len))} ${t(getSmallLengthUnit(ctx))}`;
    }
    const value = convertMeters(m, ctx.unitsSettings.len, LARGE_UNIT);
    const fmt = new Intl.NumberFormat(i18n.language, { maximumFractionDigits: value >= 100 ? 0 : 2 });
    return `${fmt.format(value)} ${t(getLargeLengthUnit(ctx))}`;
}

// "0 – 2.61 km", "1.51 – 2.23 km": one unit, the one of the end
export function formatRange(ctx, t, from, to) {
    if (Math.abs(to) < 1000) {
        return `${Math.round(convertMeters(from, ctx.unitsSettings.len))} – ${formatDistance(ctx, t, to)}`;
    }
    const value = convertMeters(from, ctx.unitsSettings.len, LARGE_UNIT);
    const fmt = new Intl.NumberFormat(i18n.language, { maximumFractionDigits: value >= 100 ? 0 : 2 });
    return `${fmt.format(value)} – ${formatDistance(ctx, t, to)}`;
}

export function formatAltitude(ctx, t, m) {
    return m == null ? '–' : `${Math.round(convertMeters(m, ctx.unitsSettings.len))} ${t(getSmallLengthUnit(ctx))}`;
}

export function formatSpeed(ctx, t, mps) {
    if (mps == null) {
        return '–';
    }
    const value = convertSpeedMS(mps, ctx.unitsSettings.speed);
    return `${value >= 10 ? Math.round(value) : value.toFixed(1)} ${t(getSpeedUnit(ctx))}`;
}

// "h:mm:ss" as the iOS "Time in motion" cell
export function formatHms(seconds) {
    if (seconds == null) {
        return '–';
    }
    const total = Math.round(seconds);
    const h = Math.floor(total / 3600);
    const m = String(Math.floor(total / 60) % 60).padStart(2, '0');
    const s = String(total % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
}

// distance and bearing from a point to another, as the iOS Plan route summary (mapCenterDistance • bearing°)
export function toNextPoint(from, to) {
    const distance = getDistance(from.lat, from.lng, to.lat, to.lng);
    const toRad = (d) => (d * Math.PI) / 180;
    const dLng = toRad(to.lng - from.lng);
    const y = Math.sin(dLng) * Math.cos(toRad(to.lat));
    const x =
        Math.cos(toRad(from.lat)) * Math.sin(toRad(to.lat)) -
        Math.sin(toRad(from.lat)) * Math.cos(toRad(to.lat)) * Math.cos(dLng);
    const bearing = Math.round(((Math.atan2(y, x) * 180) / Math.PI + 360) % 360);
    return { distance, bearing };
}

// a recording: start / end and the moving time from the point times, as GpxTrackAnalysis (a step counts as moving
// when it is faster than 0.1 m/s: distance > timeDiffMillis / 10000). null when the points carry no time.
export function trackTimes(track) {
    const time = (p) => p.ext?.time ?? p.time;
    const timed = getAllPoints(track?.points ?? []).filter((p) => time(p) > 0);
    if (timed.length < 2) {
        return null;
    }
    let moving = 0;
    let movingDistance = 0;
    for (let i = 1; i < timed.length; i++) {
        const dt = time(timed[i]) - time(timed[i - 1]);
        const d = getDistance(timed[i - 1].lat, timed[i - 1].lng, timed[i].lat, timed[i].lng);
        if (dt > 0 && d > dt / 10000) {
            moving += dt;
            movingDistance += d;
        }
    }
    return {
        start: time(timed[0]),
        end: time(timed.at(-1)),
        moving: moving > 0 ? moving / 1000 : null,
        speed: moving > 0 ? movingDistance / (moving / 1000) : null,
    };
}

// Start time / End time / Duration cells; one day: only the times, else date and time
export function timeItems(times, t) {
    if (!times) {
        return null;
    }
    const sameDay = new Date(times.start).toDateString() === new Date(times.end).toDateString();
    const format = (ms) =>
        sameDay
            ? new Date(ms).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
            : new Date(ms).toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' });
    return [
        { key: 'start-time', value: format(times.start), label: t('shared_string_start_time') },
        { key: 'end-time', value: format(times.end), label: t('shared_string_end_time') },
        { key: 'duration', value: formatDuration(t, (times.end - times.start) / 1000), label: t('duration') },
    ];
}
