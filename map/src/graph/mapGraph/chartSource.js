import { getAllPoints } from '../../manager/track/TracksManager';
import { trackProfile } from '../model/profile';
import { computeSlopes } from '../model/slopes';

// profile points with elevation, slope, speed and the time from the start (from the speeds of the routed
// legs when the points carry no time)
export function chartSource(track) {
    if (!track || !(track.points?.length > 1 || track.tracks?.some((tr) => tr.points?.length > 1))) {
        return { points: [], has: {} };
    }
    const profile = trackProfile(track);
    // a planned route has no point speeds: take the speed of its routed segment (segment.ext.speed)
    const flat = track.points ? getAllPoints(track.points) : [];
    let segmentSpeed = null;
    const routeSpeeds =
        flat.length === profile.length
            ? flat.map((pt) => {
                  const speed = Number(pt.segment?.ext?.speed);
                  if (speed > 0) {
                      segmentSpeed = speed;
                  }
                  return segmentSpeed;
              })
            : [];
    const slopes = computeSlopes(profile.map((p) => ({ ...p, elevation: p.elevation ?? p.srtmElevation })));
    let time = 0;
    let hasTime = false;
    const moveSpeeds = [];
    const points = profile.map((p, i) => {
        if (i > 0) {
            const speed = p.speed ?? routeSpeeds[i] ?? profile[i - 1].speed;
            moveSpeeds[i] = speed;
            if (speed > 0) {
                time += (p.distance - profile[i - 1].distance) / speed;
                hasTime = true;
            }
        }
        return {
            ...p,
            elevation: p.elevation ?? p.srtmElevation,
            slope: slopes?.pointSlopes[i] ?? null,
            moveSpeed: moveSpeeds[i] ?? null,
            time,
        };
    });
    return {
        points,
        has: {
            altitude: points.some((p) => p.elevation != null),
            slope: !!slopes,
            speed: points.some((p) => p.speed > 0),
            time: hasTime,
        },
    };
}

export function nearestByDistance(points, distance) {
    let lo = 0;
    let hi = points.length - 1;
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (points[mid].distance < distance) {
            lo = mid + 1;
        } else {
            hi = mid;
        }
    }
    const prev = points[lo - 1];
    return prev && distance - prev.distance < points[lo].distance - distance ? prev : points[lo];
}

// PROTOTYPE #3480: the numbers of the stats card for a part of the route (the zoomed chart):
// distance, time and speeds from the points; up/down with a 2 m step so that the noise of the
// elevation data is not summed up
const ELEVATION_STEP = 2;

export function rangeStats(points, from, to) {
    const inside = points.filter((p) => p.distance >= from && p.distance <= to);
    if (inside.length < 2) {
        return null;
    }
    const first = inside[0];
    const last = inside.at(-1);
    const distance = last.distance - first.distance;
    const duration = last.time - first.time;
    let uphill = 0;
    let downhill = 0;
    let base = null;
    let altMin = null;
    let altMax = null;
    let maxSpeed = 0;
    inside.forEach((p) => {
        if (p.moveSpeed > maxSpeed) {
            maxSpeed = p.moveSpeed;
        }
        if (p.elevation == null) {
            return;
        }
        altMin = altMin == null ? p.elevation : Math.min(altMin, p.elevation);
        altMax = altMax == null ? p.elevation : Math.max(altMax, p.elevation);
        if (base == null) {
            base = p.elevation;
        } else if (p.elevation - base >= ELEVATION_STEP) {
            uphill += p.elevation - base;
            base = p.elevation;
        } else if (base - p.elevation >= ELEVATION_STEP) {
            downhill += base - p.elevation;
            base = p.elevation;
        }
    });
    const hasEle = altMin != null;
    return {
        distance,
        duration,
        uphill: hasEle ? uphill : null,
        downhill: hasEle ? downhill : null,
        altMin,
        altMax,
        avgSpeed: duration > 0 ? distance / duration : null,
        maxSpeed: maxSpeed > 0 ? maxSpeed : null,
        timeInMotion: duration > 0 ? duration : null,
    };
}
