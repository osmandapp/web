import TracksManager, {
    openTrackOnMap,
    addDistanceToPoints,
    validateRoutePoints,
    PROFILE_LINE,
} from '@map/manager/track/TracksManager';
import TrackLayerProvider from '@map/map/util/TrackLayerProvider';
import {
    ADDED_POINT,
    addPointToTrack,
    addRoutedSegment,
    createNewPoint,
    getLastSegmentGeoProfile,
    initNewSelectedTrack,
    isAddPointByClick,
} from '@map/map/util/creator/LocalTrackHelper';
import { PROFILE_CAR, PROFILE_PEDESTRIAN } from '@map/store/geoRouter/profileConstants';
import { createEditorCtx, createPlainPoints, createRoutedPoints, NOW, TODAY } from '../../util/fixtures/tracks';
import {
    assignPointIds,
    isPointUnrouted,
    isProtectedSegment,
    splitProtectedSegment,
} from '@map/manager/track/TrackOperations';

TrackLayerProvider.createLayersByTrackData = () => null;

const GAP = TracksManager.PROFILE_GAP;

const geoRouter = { getShortGeoProfile: ({ profile = PROFILE_CAR } = {}) => ({ profile }) };

/** The point a click on the map at `lat` adds with the profile chosen in the editor. */
const clicked = (lat, profile) => createNewPoint({ e: { latlng: { lat, lng: 30 } }, geoProfile: { profile } });

/** Geometry of a routed segment: the points the router returned between two track points. */
function geometry(...coords) {
    return coords.map(([lat, lng]) => ({ lat, lng }));
}

test.each([
    [-449.6484375, -89.6484375],
    [449.6484375, 89.6484375],
    [-899.296875, -179.296875],
    [899.296875, 179.296875],
])('a map click at longitude %s creates a point at %s', (lng, expected) => {
    const latlng = { lat: 50, lng };
    const point = createNewPoint({ e: { latlng }, geoProfile: { profile: PROFILE_CAR } });

    expect(point).toMatchObject({ lat: 50, lng: expected });
    expect(latlng.lng).toBe(lng);
});

describe('what the editor may change', () => {
    test('a point is routed when it has a profile and a geometry', () => {
        const point = { profile: 'car', geometry: geometry([50, 30], [50.1, 30.1]) };

        expect(isPointUnrouted({ point, pointIndex: 1, prevPoint: {} })).toBe(false);
        expect(isPointUnrouted({ point: { geometry: [] }, pointIndex: 1, prevPoint: {} })).toBe(true);
        expect(isPointUnrouted({ point: { profile: 'car' }, pointIndex: 1, prevPoint: {} })).toBe(true);
    });

    test('an empty geometry is routed for the first point and after a gap', () => {
        const point = { profile: 'car', geometry: [] };

        expect(isPointUnrouted({ point, pointIndex: 0, prevPoint: null })).toBe(false);
        expect(isPointUnrouted({ point, pointIndex: 1, prevPoint: { profile: GAP } })).toBe(false);
        expect(isPointUnrouted({ point, pointIndex: 1, prevPoint: { profile: 'car' } })).toBe(true);
    });

    test('a routed segment can be changed, the others are protected', () => {
        jest.spyOn(console, 'error').mockImplementation(() => {});
        const routed = { geometry: geometry([50, 30], [50.1, 30.1], [50.2, 30.2]) };

        expect(isProtectedSegment({ startPoint: { profile: 'car' }, endPoint: routed })).toBe(false);
        // a plain point-to-point line is not protected either
        expect(
            isProtectedSegment({ startPoint: { profile: PROFILE_LINE }, endPoint: { geometry: geometry([50, 30]) } })
        ).toBe(false);

        expect(isProtectedSegment({ startPoint: {}, endPoint: {} })).toBe(true);
        expect(isProtectedSegment({ startPoint: { profile: PROFILE_LINE }, endPoint: routed })).toBe(true);
        expect(isProtectedSegment({ startPoint: { profile: GAP }, endPoint: { geometry: [] } })).toBe(true);
        expect(isProtectedSegment({ startPoint: null, endPoint: {} })).toBe(true);
    });
});

describe('splitProtectedSegment', () => {
    function track() {
        return [
            { lat: 50, lng: 30, profile: 'car', geometry: [] },
            {
                lat: 50.3,
                lng: 30.3,
                profile: 'car',
                geometry: geometry([50, 30], [50.1, 30.1], [50.2, 30.2], [50.3, 30.3]),
            },
        ];
    }

    test('the geometry is cut in two and the new point is inserted between them, the points it got stay', () => {
        const trackPoints = track();
        const newPoint = { lat: 50.15, lng: 30.15 };

        const split = splitProtectedSegment({ newPoint, trackPoints, geometryIndex: 1, endPointIndex: 1 });

        expect(split.map((p) => [p.lat, p.lng])).toEqual([
            [50, 30],
            [50.15, 30.15],
            [50.3, 30.3],
        ]);
        expect(split[1].geometry).toEqual(geometry([50, 30], [50.1, 30.1], [50.15, 30.15]));
        expect(split[1].profile).toBe('car');
        expect(split[2].geometry).toEqual(geometry([50.15, 30.15], [50.2, 30.2], [50.3, 30.3]));
        expect(trackPoints).toEqual(track());
        expect(newPoint).toEqual({ lat: 50.15, lng: 30.15 });
    });

    test('a part that becomes a plain line keeps a doubled point, a miss changes nothing', () => {
        const newPoint = { lat: 50.05, lng: 30.05 };

        const split = splitProtectedSegment({ newPoint, trackPoints: track(), geometryIndex: 0, endPointIndex: 1 });
        expect(split[1].geometry).toEqual(geometry([50, 30], [50.05, 30.05], [50.05, 30.05]));

        const untouched = track();
        const missed = splitProtectedSegment({
            newPoint: { lat: 1, lng: 1 },
            trackPoints: untouched,
            geometryIndex: -1,
            endPointIndex: 1,
        });
        expect(missed).toBe(untouched);
    });
});

describe('the points that go to the router', () => {
    test('plain points are taken as they are, an already routed track is not overwritten', () => {
        expect(
            validateRoutePoints([
                { lat: 50, lng: 30 },
                { lat: 50.1, lng: 30.1 },
            ])
        ).toBe(true);
        expect(validateRoutePoints([])).toBe(false);
        expect(validateRoutePoints([{ geometry: geometry([50, 30], [50.1, 30.1]) }, { geometry: [] }])).toBe(false);
    });

    test('a gap point without geometry keeps a routed track valid, the points are not changed', () => {
        const points = () => [{ geometry: [] }, { profile: GAP }, { geometry: geometry([50, 30], [50.1, 30.1]) }];
        const checked = points();

        expect(validateRoutePoints(checked)).toBe(true);
        expect(checked).toEqual(points());
    });
});

test('every point carries the length of its segment and of the track, a gap starts a new segment', () => {
    // the gap is marked on the last point of the geometry, not on the track point
    const gapGeometry = geometry([50, 30], [50, 30.1]);
    gapGeometry[gapGeometry.length - 1].profile = GAP;
    const points = [{ geometry: gapGeometry }, { geometry: geometry([50, 30.1], [50, 30.2]) }];

    addDistanceToPoints(points);

    expect(points[0].dist).toBeGreaterThan(0);
    expect(points[1].distanceSegment).toBe(points[1].dist);
    expect(points[1].distanceTotal).toBeCloseTo(points[0].dist + points[1].dist, 1);
});

describe('a new track of the editor', () => {
    beforeEach(() => jest.useFakeTimers({ now: NOW }));
    afterEach(() => jest.useRealTimers());

    test('a new track is shown on the map: one created on the map starts with the clicked point and is stored, one created by the button is empty', () => {
        const ctx = createEditorCtx();
        ctx.localTracks = [];
        ctx.setSelectedLocalTrackObj = jest.fn();
        const create = (createTrack) => {
            ctx.createTrack = createTrack;
            initNewSelectedTrack({ ctx, map: null, geoRouter, setRegisteredLayers: jest.fn() });
        };

        create({ enable: true, latlng: { lat: 50, lng: 30 } });

        expect(ctx.selectedGpxFile).toMatchObject({
            name: TODAY,
            selected: true,
            points: [
                {
                    lat: 50,
                    lng: 30,
                    ele: TracksManager.NAN_MARKER,
                    profile: PROFILE_CAR,
                    geoProfile: { profile: PROFILE_CAR },
                    geometry: [],
                },
            ],
        });
        expect(ctx.localTracks).toMatchObject([{ name: TODAY, selected: true }]);
        expect(ctx.trackState.update).toBe(true);

        create({ enable: true });

        expect(ctx.selectedGpxFile).toMatchObject({ name: `${TODAY} - 2`, selected: true, points: [] });
        // an empty track is stored with its first point, not before
        expect(ctx.localTracks).toHaveLength(1);
    });
});

describe('another track opened while one is edited', () => {
    const editedCtx = () => {
        const ctx = createEditorCtx({ points: createRoutedPoints(2) });
        ctx.createTrack = { enable: true };
        ctx.trackRouter.escapeFromLineProfile = jest.fn();

        return ctx;
    };

    test('a new track hands the edited one over to be saved', () => {
        const ctx = editedCtx();

        TracksManager.createTrack(ctx);

        const [[state]] = ctx.setCreateTrack.mock.calls;
        expect(state).toMatchObject({
            enable: true,
            closePrev: { file: { name: 'Local', points: createRoutedPoints(2) } },
        });
        expect(state.closePrev.file).not.toBe(ctx.selectedGpxFile);
    });

    test('a cloud track stops the editor and hands the edited one over to be saved', async () => {
        const ctx = editedCtx();
        ctx.gpxFiles = { 'Folder/Track.gpx': { url: 'stored' } };

        await openTrackOnMap({ file: { name: 'Folder/Track.gpx' }, ctx, showOnMap: false, returnOneTrack: true });

        expect(ctx.setCreateTrack).toHaveBeenCalledWith({
            enable: false,
            closePrev: { file: expect.objectContaining({ name: 'Local', points: createRoutedPoints(2) }) },
        });
    });
});

describe('a click on the map in the editor', () => {
    test('the first point starts the track, the next one gives its profile to the previous point and goes to the router', () => {
        const track = { points: [] };
        const first = clicked(50, PROFILE_CAR);

        expect(addPointToTrack(track, first)).toBe(ADDED_POINT.FIRST);
        expect(track.points).toEqual([first]);

        const second = clicked(50.01, PROFILE_PEDESTRIAN);

        expect(addPointToTrack(track, second)).toBe(ADDED_POINT.ROUTED);
        expect(track.points).toEqual([
            { ...first, profile: PROFILE_PEDESTRIAN, geoProfile: second.geoProfile },
            second,
        ]);
        // filled in by the router
        expect(track.points[1].geometry).toEqual([]);
        expect(track.hasGeo).toBe(true);
    });

    test('a Line point on a plain track extends the line without routing', () => {
        const track = { points: createPlainPoints(3) };
        const point = clicked(50.05, PROFILE_LINE);

        expect(addPointToTrack(track, point)).toBe(ADDED_POINT.LINE);
        expect(track.points).toEqual([
            ...createPlainPoints(2),
            { lat: 50.02, lng: 30, profile: PROFILE_LINE, geoProfile: { profile: PROFILE_LINE } },
            { ...point, geometry: undefined },
        ]);
        expect(track.points.at(-1)).not.toHaveProperty('geometry');
    });

    test('a router point on a plain track asks first: Continue puts the recorded points into one protected segment', () => {
        const points = createPlainPoints(4);
        const point = clicked(50.05, PROFILE_CAR);

        // Cancel leaves the track as it is
        expect(addPointToTrack({ points }, point)).toBe(ADDED_POINT.ASK_ROUTING);
        expect(points).toEqual(createPlainPoints(4));

        const routed = addRoutedSegment({ points, newPoint: point, geoRouter });

        expect(routed).toHaveLength(3);
        expect(routed[0]).toEqual({
            lat: 50,
            lng: 30,
            profile: PROFILE_LINE,
            geoProfile: { profile: PROFILE_LINE },
            geometry: [],
        });
        expect(routed[1]).toMatchObject({ lat: 50.03, profile: PROFILE_CAR, geoProfile: { profile: PROFILE_CAR } });
        expect(routed[1].geometry).toEqual(createPlainPoints(4));
        expect(isProtectedSegment({ startPoint: routed[0], endPoint: routed[1] })).toBe(true);
        expect(routed[2]).toBe(point);
    });

    test('the recorded points put into a routed segment keep no point ids', () => {
        const points = assignPointIds(createPlainPoints(4));

        const routed = addRoutedSegment({ points, newPoint: clicked(50.05, PROFILE_CAR), geoRouter });

        expect(routed[1].geometry).toEqual(createPlainPoints(4));
    });

    test('a click on a point of the track adds nothing', () => {
        const track = { points: createRoutedPoints(2) };

        expect(addPointToTrack(track, clicked(50.01, PROFILE_CAR))).toBeNull();
        expect(track.points).toEqual(createRoutedPoints(2));
    });

    test('a click adds a point only while the editor is on and neither the point menu nor the map menu is open', () => {
        const editor = { createTrack: { enable: true }, pointContextMenu: {} };

        expect(isAddPointByClick(editor)).toBeTruthy();
        expect(isAddPointByClick({ ...editor, pointContextMenu: { coord: { lat: 50, lng: 30 } } })).toBeFalsy();
        expect(isAddPointByClick({ ...editor, openContextMenu: true })).toBeFalsy();
        expect(isAddPointByClick({ ...editor, createTrack: { enable: false } })).toBeFalsy();
    });
});

describe('the profile of the next segment after an undo', () => {
    const router = { getGeoProfile: (geoProfile) => ({ ...geoProfile, cacheKey: geoProfile.profile }) };

    test('is the profile of the second-to-last point', () => {
        const points = createRoutedPoints(3).map((point, i) => ({
            ...point,
            geoProfile: { profile: [PROFILE_CAR, PROFILE_PEDESTRIAN, PROFILE_CAR][i] },
        }));

        expect(getLastSegmentGeoProfile(points, router)).toMatchObject({ profile: PROFILE_PEDESTRIAN });
        expect(getLastSegmentGeoProfile(points.slice(0, 1), router)).toBeNull();
    });

    test('is the profile of the second-to-last point of an imported track too, none after a gap', () => {
        const points = createRoutedPoints(3);
        points[1].profile = PROFILE_PEDESTRIAN;

        expect(getLastSegmentGeoProfile(points, router)).toMatchObject({ profile: PROFILE_PEDESTRIAN });

        points[1].profile = TracksManager.PROFILE_GAP;
        expect(getLastSegmentGeoProfile(points, router)).toBeNull();
    });
});
