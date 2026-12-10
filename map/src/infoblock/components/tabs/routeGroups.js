import TracksManager from '../../../manager/track/TracksManager';

// PROTOTYPE #3480 Plan Route: segments (split by gaps) and, inside them, runs of points with one route type
// (iOS OAPlanRouteEditingBridge buildSegment: a point belongs to the type of its incoming leg)

export function isGapPoint(point) {
    return point?.profile === TracksManager.PROFILE_GAP;
}

export function getSegments(points) {
    const segments = [];
    let current = null;
    points.forEach((point, index) => {
        if (!current) {
            current = { start: index, end: index };
            segments.push(current);
        }
        current.end = index;
        if (isGapPoint(point)) {
            current = null;
        }
    });
    return segments.map((seg, i) => ({ ...seg, index: i, groups: getGroups(points, seg) }));
}

export function legProfile(points, i) {
    const p = points[i]?.profile;
    return !p || p === TracksManager.PROFILE_GAP ? null : p;
}

// runs of points whose incoming leg has the same profile
export function getGroups(points, seg) {
    const groups = [];
    for (let j = seg.start; j <= seg.end; j++) {
        const key = j === seg.start ? legProfile(points, j) : legProfile(points, j - 1);
        const last = groups[groups.length - 1];
        if (last && last.profile === key) {
            last.end = j;
        } else {
            groups.push({ profile: key, start: j, end: j });
        }
        if (j > seg.start) {
            groups[groups.length - 1].distance = (groups[groups.length - 1].distance ?? 0) + (points[j].dist ?? 0);
        }
    }
    return groups;
}

function rangeContext(points, index) {
    const seg = getSegments(points).find((s) => index >= s.start && index <= s.end);
    const groupStart = (group) => (group.start === seg.start ? seg.start : group.start - 1);
    return { seg, groupStart };
}

// iOS point menu "Change route type before": legs of the point's group up to the point
export function profileRangeBefore(points, index) {
    const { seg, groupStart } = rangeContext(points, index);
    const group = seg.groups.find((g) => index >= g.start && index <= g.end);
    return { from: groupStart(group), to: index };
}

// iOS point menu "Change route type after": from the point to the end of the group of the next leg
export function profileRangeAfter(points, index) {
    const { seg } = rangeContext(points, index);
    const next = seg.groups.find((g) => index + 1 >= g.start && index + 1 <= g.end);
    return { from: index, to: next.end };
}
