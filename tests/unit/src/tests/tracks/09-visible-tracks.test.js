import {
    getCountVisibleTracks,
    hideAllVisTracks,
    isVisibleTrack,
    showAllVisTracks,
    updateVisibleCache,
    VISIBLE_SHARE_MARKER,
} from '@map/menu/visibletracks/VisibleTracks';
import TracksManager, {
    createTrackInfoUrl,
    openTrackOnMap,
    TRACK_VISIBLE_FLAG,
} from '@map/manager/track/TracksManager';
import { showAllVisibleTracks } from '@map/manager/track/DeleteTrackManager';
import { SHARE_TYPE } from '@map/menu/share/shareConstants';
import { createCtx, createInfoFile, createTrack } from '../../util/fixtures/tracks';

function savedVisible(value) {
    localStorage.setItem(TRACK_VISIBLE_FLAG, JSON.stringify(value));
}

function readVisible() {
    return JSON.parse(localStorage.getItem(TRACK_VISIBLE_FLAG));
}

beforeEach(() => {
    localStorage.clear();
});

describe('updateVisibleCache', () => {
    test('an opened track is added to the cache', () => {
        savedVisible({ old: [], new: [], open: [] });

        updateVisibleCache({ visible: true, file: { name: 'Folder/Track.gpx' } });

        expect(readVisible().open).toEqual(['Folder/Track.gpx']);
    });

    test('a closed track is dropped from the cache', () => {
        savedVisible({ old: [], new: [], open: ['Folder/Track.gpx', 'Other.gpx'] });

        updateVisibleCache({ visible: false, file: { name: 'Folder/Track.gpx' } });

        expect(readVisible().open).toEqual(['Other.gpx']);
    });

    test('a shared track is marked as shared in the cache', () => {
        savedVisible({ old: [], new: [], open: [] });

        updateVisibleCache({ visible: true, file: { name: 'Track.gpx' }, smartf: { type: SHARE_TYPE } });

        expect(readVisible().open).toEqual([VISIBLE_SHARE_MARKER + 'Track.gpx']);
    });

    test('the cache of an older version without open tracks is upgraded', () => {
        savedVisible({ old: ['Old.gpx'], new: [] });

        updateVisibleCache({ visible: true, file: { name: 'Track.gpx' } });

        expect(readVisible()).toEqual({ old: ['Old.gpx'], new: [], open: ['Track.gpx'] });
    });

    test('an empty cache is created on the first opened track', () => {
        updateVisibleCache({ visible: true, file: { name: 'Track.gpx' } });

        expect(readVisible()).toEqual({ old: [], new: [], open: ['Track.gpx'] });
    });
});

describe('isVisibleTrack', () => {
    test('a track shown on the map is visible', () => {
        savedVisible({ open: ['Folder/Track.gpx'] });

        expect(isVisibleTrack({ name: 'Folder/Track.gpx' })).toBe(true);
        expect(isVisibleTrack({ name: 'Other.gpx' })).toBe(false);
    });

    test('a shared track shown on the map is visible', () => {
        savedVisible({ open: [] });
        updateVisibleCache({ visible: true, file: { name: 'Track.gpx' }, smartf: { type: SHARE_TYPE } });

        expect(isVisibleTrack({ name: 'Track.gpx', sharedWithMe: true })).toBe(true);
    });

    test('an empty cache means nothing is visible', () => {
        expect(isVisibleTrack({ name: 'Track.gpx' })).toBe(false);
    });
});

describe('hideAllVisTracks / showAllVisTracks', () => {
    test('hiding all clears the opened tracks and keeps the lists', () => {
        savedVisible({ old: ['Old.gpx'], new: ['New.gpx'], open: ['New.gpx'] });

        hideAllVisTracks();

        expect(readVisible()).toEqual({ old: ['Old.gpx'], new: ['New.gpx'], open: [] });
    });

    test('showing all opens every known track', () => {
        savedVisible({ old: ['Old.gpx'], new: ['New.gpx'], open: [] });

        showAllVisTracks();

        expect(readVisible().open).toEqual(['Old.gpx', 'New.gpx']);
    });

    test('an empty cache is left empty', () => {
        hideAllVisTracks();
        showAllVisTracks();

        expect(localStorage.getItem(TRACK_VISIBLE_FLAG)).toBeNull();
    });
});

describe('getCountVisibleTracks', () => {
    test('only the recently opened tracks are counted', () => {
        expect(getCountVisibleTracks({ new: ['A.gpx', 'B.gpx'], old: ['C.gpx'] })).toBe(2);
        expect(getCountVisibleTracks({ old: ['C.gpx'] })).toBe(0);
        expect(getCountVisibleTracks(null)).toBe(0);
    });
});

describe('an own and a shared track of one name', () => {
    test('the link of the shared track carries its key, the own one has none', () => {
        expect(createTrackInfoUrl('run.gpx')).toBe('/map/mydata/tracks/info/cnVuLmdweA%3D%3D');
        expect(createTrackInfoUrl('run.gpx', 'key-1')).toBe('/map/mydata/tracks/info/cnVuLmdweA%3D%3D/key-1');
    });

    test('a shared track opened while the own one is open stays on the map', async () => {
        const ctx = createCtx({ track: { name: 'run.gpx' }, gpxFiles: { 'run.gpx': { name: 'run.gpx', url: 'own' } } });
        ctx.shareWithMeFiles = { tracks: { 'run.gpx': { name: 'run.gpx', url: 'shared', sharedWithMe: true } } };

        const opened = await openTrackOnMap({
            file: { name: 'run.gpx', sharedWithMe: true },
            smartf: { type: SHARE_TYPE },
            ctx,
            returnOneTrack: true,
        });

        expect(opened['run.gpx'].url).toBe('shared');
    });

    test('show all keeps the own and the shared track apart', async () => {
        const own = { name: 'run.gpx', url: 'own' };
        const shared = { name: 'run.gpx', url: 'shared', sharedWithMe: true };
        const ctx = createCtx({ track: {}, gpxFiles: { 'run.gpx': own } });
        ctx.shareWithMeFiles = { tracks: { 'run.gpx': shared } };
        ctx.setShareWithMeFiles = jest.fn((update) => (ctx.shareWithMeFiles = update(ctx.shareWithMeFiles)));
        ctx.visibleTracks = { old: [], new: [own, shared] };
        ctx.setGpxLoading = jest.fn();

        await showAllVisibleTracks(ctx);

        expect(ctx.gpxFiles['run.gpx'].url).toBe('own');
        expect(ctx.shareWithMeFiles.tracks['run.gpx'].url).toBe('shared');
        expect(ctx.setVisibleTracks.mock.calls[0][0].new.map((track) => track.url)).toEqual(['own', 'shared']);
    });

    test('the shared track is not drawn with the appearance of the own one', async () => {
        const ownInfo = createInfoFile({ name: 'run.gpx', data: { color: '#ff0000' } });
        const ctx = createCtx({ track: {}, uniqueFiles: [ownInfo] });
        ctx.shareWithMeFiles = { tracks: {} };
        const points = [
            { lat: 50, lng: 30 },
            { lat: 50.01, lng: 30 },
        ];
        const sharedTrack = createTrack({ name: 'run.gpx', tracks: [{ points }] });
        jest.spyOn(TracksManager, 'loadTrackData').mockResolvedValue(sharedTrack);

        const opened = await openTrackOnMap({
            file: { name: 'run.gpx', sharedWithMe: true },
            smartf: { type: SHARE_TYPE },
            ctx,
            returnOneTrack: true,
        });

        expect(opened['run.gpx'].info).toBeUndefined();
    });
});
