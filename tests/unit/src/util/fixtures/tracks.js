import { OBJECT_TYPE_CLOUD_TRACK, OBJECT_TYPE_LOCAL_TRACK } from '@map/context/AppContext';
import TracksManager, { PROFILE_LINE } from '@map/manager/track/TracksManager';
import { PROFILE_TRUCK } from '@map/store/geoRouter/profileConstants';

export const CLOUD_FOLDER = 'Folder';
export const CLOUD_TRACK_NAME = 'Folder/Track.gpx';
export const WPT_GROUP = 'My group';

export const LOGGED_IN = { loginUser: 'osmand@grr.la' };

export const lats = (points) => points.map((point) => point.lat);

/** The moment a new track is created at in the tests, and the date name it gets. */
export const NOW = new Date('2026-11-17T12:00:00Z');
export const TODAY = 'Tue Nov 17 2026';

const METERS_IN_DEGREE = 111226.29;

/** Waypoint group as it comes from a parsed gpx - `points` and `ext` must not reach the .info file. */
export function createPointsGroups({ hidden = false } = {}) {
    return {
        [WPT_GROUP]: {
            points: [{ lat: 50.45, lng: 30.52, name: 'wpt' }],
            ext: { color: '#ff0000' },
            color: '#ff0000',
            hidden,
        },
    };
}

export function createTrack({
    name,
    pointsGroups = createPointsGroups(),
    info = undefined,
    tracks = undefined,
    wpts = undefined,
} = {}) {
    return { name, pointsGroups, info, tracks, wpts };
}

export function createCtx({ track, cloud = true, uniqueFiles = [], gpxFiles = {} } = {}) {
    // the app calls the setters both with a value and with an updater, as react does
    const setter = (key) => jest.fn((update) => (ctx[key] = typeof update === 'function' ? update(ctx[key]) : update));
    const ctx = {
        currentObjectType: cloud ? OBJECT_TYPE_CLOUD_TRACK : OBJECT_TYPE_LOCAL_TRACK,
        selectedGpxFile: track,
        selectedGpxFileRef: {
            get current() {
                return ctx.selectedGpxFile;
            },
        },
        localTracks: cloud ? [] : [track],
        createTrack: null,
        listFiles: { uniqueFiles },
        gpxFiles,
        shareWithMeFiles: { tracks: {} },
        shareFilesCache: {},
        tracksGroups: [],
        // useMutator: the callback gets a shallow copy of the previous state and mutates it
        mutateGpxFiles: jest.fn((update) => {
            const next = { ...ctx.gpxFiles };
            update(next);
            ctx.gpxFiles = next;
        }),
        setTracksGroups: setter('tracksGroups'),
        setCreateTrack: jest.fn(),
        setListFiles: setter('listFiles'),
        setGpxFiles: setter('gpxFiles'),
        setUpdateFiles: jest.fn(),
        setSelectedSort: jest.fn(),
        setSmartFoldersCache: jest.fn(),
        setShareWithMeFiles: setter('shareWithMeFiles'),
        setShareFilesCache: setter('shareFilesCache'),
        setFavorites: setter('favorites'),
        setVisibleTracks: jest.fn(),
        setCurrentObjectType: setter('currentObjectType'),
        openGroups: [],
        setOpenGroups: jest.fn(),
        setSelectedGpxFile: setter('selectedGpxFile'),
        setLocalTracks: setter('localTracks'),
        setTrackErrorMsg: setter('trackErrorMsg'),
        setGpxLoading: jest.fn(),
        setSmartFoldersLoading: jest.fn(),
        setUpdateMarkers: jest.fn(),
    };

    return ctx;
}

/** Entry of ctx.listFiles for an already uploaded .info file. */
export function createInfoFile({ name = CLOUD_TRACK_NAME, updatetimems = 1700000000000, data = {} } = {}) {
    return { name: name + '.info', updatetimems, details: { data } };
}

/** Point of the track editor `i` hundredths of a degree north of 50, optionally with the geometry leading to it. */
export function createEditorPoint(i, { profile = 'car', geometry } = {}) {
    return { lat: 50 + i / 100, lng: 30, profile, ...(geometry && { geometry }) };
}

/** Points of an imported plain track as the editor holds them: no profile and no geometry. */
export function createPlainPoints(n) {
    return Array.from({ length: n }, (_, i) => {
        const { lat, lng } = createEditorPoint(i);
        return { lat, lng };
    });
}

/** Point `i` of the editor with the geometry of the segment routed to it from point `i - 1`. */
export function createRoutedPoint(i, { profile } = {}) {
    return createEditorPoint(i, { profile, geometry: [createEditorPoint(i - 1), createEditorPoint(i)] });
}

/** Plain track of the editor with a gap after point `gapAt`, as a plain gpx of several segments is loaded. */
export function createPlainGapPoints(n, gapAt) {
    const points = createPlainPoints(n);
    points[gapAt].profile = TracksManager.PROFILE_GAP;

    return points;
}

/** Routed track of the editor: every point but the first carries the geometry of the segment leading to it. */
export function createRoutedPoints(n) {
    return Array.from({ length: n }, (_, i) =>
        i === 0 ? createEditorPoint(0, { geometry: [] }) : createRoutedPoint(i)
    );
}

/** Routed track of the editor with a gap after point `gapAt`, as Split leaves it: nothing leads to the next point. */
export function createGapPoints(n, gapAt) {
    const points = createRoutedPoints(n);
    points[gapAt].profile = TracksManager.PROFILE_GAP;
    points[gapAt].geometry.at(-1).profile = TracksManager.PROFILE_GAP;
    points[gapAt + 1].geometry = [];

    return points;
}

/** Recorded geometry of a protected piece from editor point `from` to `to`: `size` vertices along the meridian. */
export function createRecordedGeometry(from, to, size = 4) {
    return Array.from({ length: size }, (_, k) => {
        const { lat, lng } = createEditorPoint(from + ((to - from) * k) / (size - 1));
        return { lat, lng };
    });
}

/** Editor track as Continue of "Add segment with routing" leaves it: a recorded piece from point 0 to 1, a route to `n - 1`. */
export function createRecordedThenRoutedPoints(n = 3) {
    return [
        createEditorPoint(0, { profile: PROFILE_LINE, geometry: [] }),
        createEditorPoint(1, { geometry: createRecordedGeometry(0, 1) }),
        ...Array.from({ length: n - 2 }, (_, i) => createRoutedPoint(i + 2)),
    ];
}

/** Editor track routed up to point `from`, a recorded piece from it to the next point. */
export function createRoutedThenRecordedPoints(from = 1) {
    const points = createRoutedPoints(from + 1);
    points[from].profile = PROFILE_LINE;

    return [...points, createEditorPoint(from + 1, { geometry: createRecordedGeometry(from, from + 1) })];
}

/** Track point `meters` north of 50° along the meridian, as `getDistance` (R = 6372.8 km) measures it. */
export function createPointAt(meters, extra = {}) {
    return { lat: 50 + meters / METERS_IN_DEGREE, lng: 30, ...extra };
}

/**
 * Routed track as the server returns it, a point every 100 m. Each `[types, length]` segment of osmand:route
 * starts at the last point of the previous one and its `ext` is attached to that point.
 */
export function createRouteSegmentPoints(segments) {
    const count = 1 + segments.reduce((sum, [, length]) => sum + length - 1, 0);
    const points = Array.from({ length: count }, (_, i) => createPointAt(i * 100));
    let start = 0;
    segments.forEach(([types, length]) => {
        points[start].segment = { ext: { types, length: String(length) } };
        start += length - 1;
    });

    return points;
}

/** A count kept in state as the app keeps it: the setter takes an update of the count, `values` are the counts it went through. */
export function createCounter() {
    const counter = { value: 0, values: [] };
    counter.set = (update) => {
        counter.value = update(counter.value);
        counter.values.push(counter.value);
    };

    return counter;
}

/**
 * ctx of the track editor: a local track open on the map, the routing cache and a router that answers
 * with a straight line. The router is set to the truck profile, which no editor point uses, and keeps
 * the profile of every pair it routed in `routed`. `geoRouter` is what the layers pass around separately from ctx.
 */
export function createEditorCtx({ points = [] } = {}) {
    const track = { name: 'Local', points, layers: { addLayer: jest.fn(), getLayers: () => [] } };
    const ctx = createCtx({ track, cloud: false });
    ctx.createTrack = { enable: false };
    ctx.trackState = {};
    ctx.routingCache = {};
    ctx.mutateRoutingCache = (update) => update(ctx.routingCache);
    const router = {
        profile: PROFILE_TRUCK,
        routed: [],
        getGeoProfile: (point) => {
            const profile = point ? point.profile : router.profile;
            return { profile, cacheKey: `key-${profile}` };
        },
        onGeoProfile: (geoProfile) => (router.profile = geoProfile.profile),
        getColor: () => '#0000ff',
        updateRouteBetweenPoints: jest.fn(async (ctx, start, end, geoProfile = router.getGeoProfile()) => {
            router.routed.push({ start, profile: geoProfile.profile });

            return { points: [start, end].map(({ lat, lng }) => ({ lat, lng })) };
        }),
    };
    ctx.trackRouter = router;
    ctx.setTrackState = jest.fn();
    ctx.setProcessRouting = jest.fn();
    ctx.setUpdateInfoBlock = jest.fn();
    ctx.setLoadingContextMenu = jest.fn();
    ctx.setPointContextMenu = jest.fn();
    const editorAnalyses = createCounter();
    ctx.setRunningEditorAnalyses = (update) => {
        editorAnalyses.set(update);
        ctx.analysisLoading = editorAnalyses.value > 0;
    };

    return ctx;
}
