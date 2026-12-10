import TracksManager, { getEditorActions, publishEditedTrack } from './track/TracksManager';
import * as TrackOperations from './track/TrackOperations';
import { requestAnalysisNow } from '../context/TracksRoutingCache';
import isEmpty from 'lodash-es/isEmpty';
import i18n from '../i18n';

const MAX_ROUTED_PLAIN_POINTS = 20;

function deleteWpt(ind, ctx) {
    if (ind === -1) return;
    ctx.setSelectedGpxFile((track) => ({
        ...track,
        wpts: track.wpts.filter((_, i) => i !== ind),
        updateLayers: true,
        wptChangedFlag: (track.wptChangedFlag || 0) + 1,
    }));

    TracksManager.updateState(ctx);
}

function deleteAllWpts(ctx) {
    ctx.setSelectedGpxFile((track) => ({
        ...track,
        wpts: [],
        pointsGroups: {},
        updateLayers: true,
        wptChangedFlag: (track.wptChangedFlag || 0) + 1,
    }));
    TracksManager.updateState(ctx);
}

function reorder(startIndex, endIndex, ctx) {
    const points = TrackOperations.reorder(ctx.selectedGpxFile.points, startIndex, endIndex);
    if (points === ctx.selectedGpxFile.points) {
        return;
    }
    const joinedIndex = endIndex <= startIndex ? startIndex + 1 : startIndex;
    applyOperation(ctx, points, [joinedIndex, endIndex, endIndex + 1]);
}

function deletePoint(index, ctx) {
    if (!ctx.selectedGpxFile.points) {
        return;
    }
    if (ctx.selectedGpxFile.points.length === 1) {
        deleteAllPoints(ctx);
        return;
    }
    let points = TrackOperations.deletePoint(ctx.selectedGpxFile.points, index);
    points = dropSinglePointType(ctx.selectedGpxFile.points, points, index);
    if (points.length === 1) {
        ctx.setUpdateInfoBlock(true);
    }
    applyOperation(ctx, points, [index]);
}

// PROTOTYPE #3480: a point alone in its route type group takes the type away with it - the merged leg gets the type
// of the next leg (iOS and Android keep the previous point's type, so the type moves to the next point instead)
function dropSinglePointType(before, after, index) {
    const gap = TracksManager.PROFILE_GAP;
    const removed = before[index];
    const prev = before[index - 1];
    if (!prev || !before[index + 1] || prev.profile === gap || removed.profile === gap) {
        return after;
    }
    const inType = prev.profile;
    if (!inType || inType === removed.profile) {
        return after;
    }
    const prevIsSegmentStart = index - 1 === 0 || before[index - 2].profile === gap;
    if (!prevIsSegmentStart && before[index - 2].profile === inType) {
        return after; // the group has more points
    }
    const result = [...after];
    result[index - 1] = { ...after[index - 1], profile: removed.profile, geoProfile: removed.geoProfile };
    result[index] = { ...after[index], geometry: [] };
    return result;
}

// PROTOTYPE #3480 while "Cut after this point" waits for the end point, a map click picks a point, adds none
let pickingCutEnd = false;
function setPickingCutEnd(value) {
    pickingCutEnd = value;
}
function isPickingCutEnd() {
    return pickingCutEnd;
}

// PROTOTYPE #3480 "Move Point" (iOS) applied from the Change location mode: the same as dragging the point marker: the legs to and from the point are routed again
function movePointTo(index, { lat, lng }, ctx) {
    const track = { ...ctx.selectedGpxFile };
    if (!track.points?.[index]) {
        return;
    }
    track.points = TrackOperations.movePoint(track.points, index, { lat, lng });
    publishEditedTrack(getEditorActions(ctx), track);
}

// PROTOTYPE #3480 "Cut after this point": the points between from and to go away, from -> to is routed again
function cutBetween(from, to, ctx) {
    const points = ctx.selectedGpxFile.points;
    if (!points || to - from < 2) {
        return;
    }
    const end = points[to].geometry ? { ...points[to], geometry: [] } : points[to]; // routed legs: route again
    const result = [...points.slice(0, from + 1), end, ...points.slice(to + 1)];
    applyOperation(ctx, result, [from + 1]);
}

function deleteAllPoints(ctx) {
    ctx.setSelectedGpxFile(TracksManager.clearTrack(ctx.selectedGpxFile, []));
    ctx.setUpdateInfoBlock(true);
    TracksManager.updateState(ctx);
}

function trimBefore(index, ctx) {
    if (index !== -1 && index !== 0) {
        applyOperation(ctx, TrackOperations.trimBefore(ctx.selectedGpxFile.points, index));
    }
}

function trimAfter(index, ctx) {
    if (index !== -1 && index !== ctx.selectedGpxFile.points.length - 1) {
        applyOperation(ctx, TrackOperations.trimAfter(ctx.selectedGpxFile.points, index));
    }
}

function split(index, ctx) {
    applyOperation(ctx, TrackOperations.split(ctx.selectedGpxFile.points, index));
}

// PROTOTYPE #3480: iOS/Android "Start new segment" - a gap after the last point, the next added point starts a segment
function startNewSegment(ctx) {
    const points = ctx.selectedGpxFile.points;
    const last = points.length - 1;
    if (last < 1 || points[last].profile === TracksManager.PROFILE_GAP) {
        return;
    }
    const result = [...points];
    result[last] = TrackOperations.withGap(points[last]);
    applyOperation(ctx, result);
}

function join(index, ctx) {
    applyOperation(ctx, TrackOperations.join(ctx.selectedGpxFile.points, index), [index + 1]);
}

function updateLastPointProfile(track, geoProfile) {
    if (track.points?.length > 0) {
        const last = track.points.length - 1;
        if (track.points[last].profile !== TracksManager.PROFILE_GAP) {
            track.points = TrackOperations.setProfile(track.points, last, geoProfile);
        }
    }
}

function changeSegmentProfile(track, index, geoProfile) {
    changeSegmentsProfile(track, index, index + 1, geoProfile);
}

function findSegmentStarts(points, from, to, predicate) {
    const starts = [];
    for (let i = from; i < to; i++) {
        if (predicate({ startPoint: points[i], endPoint: points[i + 1] })) {
            starts.push(i);
        }
    }

    return starts;
}

function changeSegmentsProfile(track, from, to, geoProfile) {
    const isChangeable = (segment) => !TrackOperations.isProtectedSegment(segment);
    const changed = findSegmentStarts(track.points, from, to, isChangeable);
    track.points = TrackOperations.setSegmentsProfile(track.points, changed, geoProfile);
}

function routePlainSegments(track, ctx, geoProfile) {
    if (geoProfile.profile === TracksManager.PROFILE_LINE) {
        return;
    }
    const plain = findSegmentStarts(track.points, 0, track.points.length - 1, TrackOperations.isPlainGpxSegment);
    if (plain.length === 0) {
        return;
    }
    const plainPoints = TrackOperations.countSegmentPoints(plain);
    if (plainPoints > MAX_ROUTED_PLAIN_POINTS) {
        ctx.setTrackErrorMsg({
            title: i18n.t('web:route_too_many_points_title'),
            msg: i18n.t('web:route_too_many_points_msg', { points: plainPoints, count: MAX_ROUTED_PLAIN_POINTS }),
        });

        return;
    }
    track.points = TrackOperations.setPlainSegmentsProfile(track.points, plain, geoProfile);
    track.hasGeo = true;
}

function changeProfile({ ctx, geoProfile, changeOne, changeAll }) {
    if (!ctx.selectedGpxFile.points?.length) {
        return false; // on empty track
    }
    const track = { ...ctx.selectedGpxFile, zoom: false };
    const changed = changeTrackProfile({ track, ctx, geoProfile, changeOne, changeAll });
    if (changed) {
        ctx.setSelectedGpxFile(track);
        TracksManager.updateState(ctx);
    }

    return changed;
}

// PROTOTYPE #3480: Route tab "Change route type" - the legs from..to get geoProfile (iOS profile group / range)
function changeRangeProfile({ ctx, from, to, geoProfile }) {
    const track = { ...ctx.selectedGpxFile, zoom: false };
    changeSegmentsProfile(track, from, to, geoProfile);
    routePlainSegments(track, ctx, geoProfile);
    if (to >= track.points.length - 1) {
        updateLastPointProfile(track, geoProfile);
    }
    ctx.setSelectedGpxFile(track);
    TracksManager.updateState(ctx);
}

function changeTrackProfile({ track, ctx, geoProfile, changeOne, changeAll }) {
    const partialEdit = [TracksManager.CHANGE_PROFILE_BEFORE, TracksManager.CHANGE_PROFILE_AFTER].includes(
        ctx.trackProfileManager?.change
    );
    if (!partialEdit) {
        if (changeAll) {
            // whole track - all segments
            if (track.points?.length > 1) {
                changeSegmentsProfile(track, 0, track.points.length - 1, geoProfile);
                routePlainSegments(track, ctx, geoProfile);
                updateLastPointProfile(track, geoProfile);
                return true;
            } else {
                if (track.points?.length > 0) {
                    track.points = TrackOperations.setProfile(track.points, 0, geoProfile);
                }
                return true;
            }
        } else {
            updateLastPointProfile(track, geoProfile); // just update last point's profile
            return true;
        }
    } else {
        if (changeOne) {
            // before or after - one segment
            if (ctx.trackProfileManager?.change === TracksManager.CHANGE_PROFILE_BEFORE) {
                changeSegmentProfile(track, ctx.trackProfileManager.pointInd - 1, geoProfile);
                return true;
            } else if (ctx.trackProfileManager?.change === TracksManager.CHANGE_PROFILE_AFTER) {
                changeSegmentProfile(track, ctx.trackProfileManager.pointInd, geoProfile);
                return true;
            }
        } else if (changeAll) {
            // before or after - all segments
            if (ctx.trackProfileManager?.change === TracksManager.CHANGE_PROFILE_BEFORE) {
                changeSegmentsProfile(track, 0, ctx.trackProfileManager.pointInd, geoProfile);
                return true;
            } else if (ctx.trackProfileManager?.change === TracksManager.CHANGE_PROFILE_AFTER) {
                changeSegmentsProfile(track, ctx.trackProfileManager.pointInd, track.points.length - 1, geoProfile);
                updateLastPointProfile(track, geoProfile);
                return true;
            }
        }
    }
    return false;
}

function getPointMenuItems(points, index) {
    const isGap = (i) => points[i]?.profile === TracksManager.PROFILE_GAP;
    const isRecorded = (end) =>
        end > 0 && TrackOperations.isRecordedSegment({ startPoint: points[end - 1], endPoint: points[end] });
    const isPlain = (end) =>
        end > 0 && TrackOperations.isPlainGpxSegment({ startPoint: points[end - 1], endPoint: points[end] });
    const last = points.length - 1;

    return {
        trimBefore: index > 0 && !isGap(index) && !isGap(index - 1),
        splitBefore:
            index >= 2 &&
            index < last &&
            !isGap(index) &&
            !isGap(index - 1) &&
            !isGap(index - 2) &&
            !isEmpty(points[index].geometry) &&
            !isRecorded(index),
        joinBefore: isGap(index - 1),
        profileBefore: index > 0 && !isGap(index - 1) && !isRecorded(index) && !isPlain(index),
        trimAfter: index < last && !isGap(index) && !isGap(index - 1),
        splitAfter:
            index >= 1 &&
            index < last - 1 &&
            !isGap(index) &&
            !isGap(index - 1) &&
            !isGap(index + 1) &&
            !isEmpty(points[index].geometry) &&
            !isRecorded(index + 1),
        joinAfter: isGap(index),
        profileAfter: index < last && !isGap(index) && !isRecorded(index + 1) && !isPlain(index + 1),
    };
}

function applyOperation(ctx, points, indexes = []) {
    const track = { ...ctx.selectedGpxFile, points };
    publishEditedTrack(ctx, track);
    if (!indexes.some((index) => TrackOperations.isWaitingForRouter(points, index))) {
        requestAnalysisNow({ ctx, track });
    }
}

const PointManager = {
    deletePoint,
    deleteAllPoints,
    deleteWpt,
    deleteAllWpts,
    reorder,
    trimBefore,
    trimAfter,
    split,
    join,
    startNewSegment,
    cutBetween,
    setPickingCutEnd,
    isPickingCutEnd,
    movePointTo,
    changeProfile,
    changeRangeProfile,
    getPointMenuItems,
};

export default PointManager;
