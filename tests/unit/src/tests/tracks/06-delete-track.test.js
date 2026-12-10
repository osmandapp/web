import { deleteTrack, deleteTrackFolder, deleteTracksFromMap } from '@map/manager/track/DeleteTrackManager';
import { apiGet, apiPost } from '@map/util/HttpApi';
import { findRequest } from '../../util/requests';
import { createTrackGroups, findGroupByName } from '@map/manager/track/TracksManager';
import FavoritesManager, { FAVORITE_FILE_TYPE } from '@map/manager/FavoritesManager';
import { OBJECT_TYPE_CLOUD_TRACK } from '@map/context/AppContext';
import { SHARE_TYPE } from '@map/menu/share/shareConstants';
import { createCtx, LOGGED_IN } from '../../util/fixtures/tracks';

function cloudCtx() {
    return createCtx({ uniqueFiles: [{ name: 'Folder/Track.gpx', type: 'GPX' }] });
}

beforeEach(() => {
    apiPost.mockResolvedValue({ status: 200 });
    apiGet.mockImplementation(async (url) => {
        if (url.endsWith('/mapapi/list-files')) {
            return { json: async () => ({ uniqueFiles: [] }) };
        }
        if (url.endsWith('/mapapi/get-smart-folders')) {
            return { data: [] };
        }

        return { data: { status: 'ok' } };
    });
});

describe('deleteTrack', () => {
    test('the file is deleted in the cloud and dropped from the list', async () => {
        const ctx = cloudCtx();

        await deleteTrack({ file: { name: 'Folder/Track.gpx' }, ctx, ltx: LOGGED_IN });

        const { options } = findRequest(apiPost, '/mapapi/delete-file');
        expect(options.params).toEqual({ name: 'Folder/Track.gpx', type: 'GPX' });
        expect(ctx.listFiles.uniqueFiles).toEqual([]);
    });

    test('the open track is marked for removal on the map', async () => {
        const ctx = cloudCtx();

        await deleteTrack({ file: { name: 'Folder/Track.gpx' }, ctx, ltx: LOGGED_IN });

        const mutate = ctx.mutateGpxFiles.mock.calls[0][0];
        const files = { 'Folder/Track.gpx': { url: 'http://track' } };
        mutate(files);
        expect(files['Folder/Track.gpx']).toEqual({ url: null, delete: true });
    });

    test('the shared track of the same name stays in the visible tracks', async () => {
        const ctx = cloudCtx();
        const own = { name: 'Folder/Track.gpx' };
        const shared = { ...own, sharedWithMe: true };

        await deleteTrack({ file: own, ctx, ltx: LOGGED_IN });

        const update = ctx.setVisibleTracks.mock.calls[0][0];
        expect(update({ new: [own, shared], old: [own, shared] })).toEqual({ new: [shared], old: [shared] });
    });

    test('the open folder keeps the track of the same name from the other storage', async () => {
        apiPost.mockResolvedValue({ ok: true, status: 200 });
        const own = { name: 'Folder/Track.gpx' };
        const shared = { ...own, sharedWithMe: true };
        const sharedFolderOpen = cloudCtx();
        sharedFolderOpen.openGroups = [{ files: [shared], type: SHARE_TYPE }];
        const ownFolderOpen = cloudCtx();
        ownFolderOpen.openGroups = [{ groupFiles: [own], realSize: 1 }];

        await deleteTrack({ file: own, ctx: sharedFolderOpen, ltx: LOGGED_IN });
        await deleteTrack({ file: shared, ctx: ownFolderOpen, ltx: LOGGED_IN, shared: true });

        expect(sharedFolderOpen.openGroups[0].files).toEqual([shared]);
        expect(ownFolderOpen.openGroups[0].groupFiles).toEqual([own]);
    });

    test('a local track is deleted from the local list only, the cloud is not asked', async () => {
        const ctx = createCtx({ track: { name: 'Local' }, cloud: false });

        await deleteTrack({ file: null, ctx, ltx: LOGGED_IN });

        expect(ctx.localTracks).toEqual([]);
        expect(apiPost).not.toHaveBeenCalled();
    });

    test('nothing happens without a logged in user', async () => {
        await deleteTrack({ file: { name: 'Folder/Track.gpx' }, ctx: cloudCtx(), ltx: {} });

        expect(apiPost).not.toHaveBeenCalled();
    });

    test('a nameless track is not deleted', async () => {
        const ctx = cloudCtx();
        ctx.selectedGpxFile = {};

        await deleteTrack({ file: null, ctx, ltx: LOGGED_IN });

        expect(apiPost).not.toHaveBeenCalled();
    });
});

describe('deleteTrack: a favorites group shared with me', () => {
    const favFile = (file) => ({ name: 'favorites-food.gpx', type: FAVORITE_FILE_TYPE, ...file });
    const ownGroup = FavoritesManager.createGroup(favFile({ userid: 1 }));
    const sharedGroup = FavoritesManager.createGroup(favFile({ userid: 2, sharedWithMe: true }));
    const otherSharedGroup = FavoritesManager.createGroup(favFile({ userid: 3, sharedWithMe: true }));
    const sharedRun = { name: 'Run.gpx', url: 'http://run', sharedWithMe: true };

    async function remove({ ok }) {
        apiPost.mockResolvedValue({ ok });
        const ctx = createCtx();
        ctx.favorites = {
            groups: [ownGroup, otherSharedGroup, sharedGroup],
            mapObjs: {
                [ownGroup.id]: { name: 'own' },
                [otherSharedGroup.id]: { name: 'other' },
                [sharedGroup.id]: { name: 'shared' },
            },
        };
        ctx.shareWithMeFiles = { tracks: { 'Run.gpx': sharedRun } };
        await deleteTrack({ file: sharedGroup.file, ctx, ltx: LOGGED_IN, shared: true, type: FAVORITE_FILE_TYPE });

        return ctx;
    }

    test('it leaves the menu and the map, the groups of the same file name and the shared tracks stay', async () => {
        const { favorites, shareWithMeFiles } = await remove({ ok: true });

        expect(favorites).toEqual({
            groups: [ownGroup, otherSharedGroup],
            mapObjs: { [ownGroup.id]: { name: 'own' }, [otherSharedGroup.id]: { name: 'other' } },
        });
        expect(shareWithMeFiles).toEqual({ tracks: { 'Run.gpx': sharedRun } });
    });

    test('it stays when the server did not remove it', async () => {
        const { favorites, setTrackErrorMsg } = await remove({ ok: false });

        expect(favorites.groups).toEqual([ownGroup, otherSharedGroup, sharedGroup]);
        expect(setTrackErrorMsg).toHaveBeenCalledWith({
            title: 'Delete error',
            msg: 'We could not delete the file. Please try again later.',
        });
    });
});

describe('deleteTrack: track groups', () => {
    function ctxWithGroups(names, updatetimems = () => 1000) {
        const files = names.map((name) => ({ name, updatetimems: updatetimems(name) }));
        const ctx = createCtx({ uniqueFiles: files });
        ctx.tracksGroups = createTrackGroups({ files, ctx });
        return ctx;
    }

    test('a track of a folder is removed from that folder', async () => {
        const ctx = ctxWithGroups(['Folder/Track.gpx', 'Folder/Second.gpx']);

        await deleteTrack({ file: { name: 'Folder/Track.gpx' }, ctx, ltx: LOGGED_IN });

        const folder = findGroupByName(ctx.tracksGroups, 'Folder');
        expect(folder.groupFiles.map((f) => f.name)).toEqual(['Folder/Second.gpx']);
        expect(folder.files.map((f) => f.name)).toEqual(['Folder/Second.gpx']);
        expect(folder.realSize).toBe(1);
    });

    test('a track of a subfolder is removed from that subfolder', async () => {
        const ctx = ctxWithGroups(['Folder/Nested/Deep.gpx', 'Folder/Own.gpx']);

        await deleteTrack({ file: { name: 'Folder/Nested/Deep.gpx' }, ctx, ltx: LOGGED_IN });

        const nested = findGroupByName(ctx.tracksGroups, 'Folder/Nested');
        expect(nested.groupFiles).toEqual([]);
        expect(nested.realSize).toBe(0);
    });

    test('a track without a folder is removed from the default group', async () => {
        const ctx = ctxWithGroups(['Track.gpx', 'Second.gpx']);

        await deleteTrack({ file: { name: 'Track.gpx' }, ctx, ltx: LOGGED_IN });

        const defaultGroup = findGroupByName(ctx.tracksGroups, '');
        expect(defaultGroup.files.map((f) => f.name)).toEqual(['Second.gpx']);
    });

    test('a root track is removed from the default group that owns folders', async () => {
        const ctx = ctxWithGroups(['Track.gpx', 'Folder/Inside.gpx']);

        await deleteTrack({ file: { name: 'Track.gpx' }, ctx, ltx: LOGGED_IN });

        const defaultGroup = findGroupByName(ctx.tracksGroups, '');
        expect(defaultGroup.groupFiles).toEqual([]);
        expect(defaultGroup.files.map((f) => f.name)).toEqual(['Folder/Inside.gpx']);
        expect(defaultGroup.realSize).toBe(1);
    });

    test('the groups above the track are updated too', async () => {
        const ctx = ctxWithGroups(['Root.gpx', 'Folder/Nested/Deep.gpx']);

        await deleteTrack({ file: { name: 'Folder/Nested/Deep.gpx' }, ctx, ltx: LOGGED_IN });

        const folder = findGroupByName(ctx.tracksGroups, 'Folder');
        expect(folder.files).toEqual([]);
        expect(folder.realSize).toBe(0);
        const defaultGroup = findGroupByName(ctx.tracksGroups, '');
        expect(defaultGroup.files.map((f) => f.name)).toEqual(['Root.gpx']);
        expect(defaultGroup.realSize).toBe(1);
    });

    test('the folder date follows the deleted track', async () => {
        const ctx = ctxWithGroups(['Folder/Old.gpx', 'Folder/New.gpx'], (name) =>
            name.endsWith('New.gpx') ? 5000 : 1000
        );

        await deleteTrack({ file: { name: 'Folder/New.gpx' }, ctx, ltx: LOGGED_IN });

        expect(findGroupByName(ctx.tracksGroups, 'Folder').lastModifiedMs).toBe(1000);
    });

    test('a track is deleted even when the groups are not loaded yet', async () => {
        const ctx = createCtx({ uniqueFiles: [{ name: 'Track.gpx' }] });

        await deleteTrack({ file: { name: 'Track.gpx' }, ctx, ltx: LOGGED_IN });

        expect(ctx.listFiles.uniqueFiles).toEqual([]);
    });
});

describe('deleteTrackFolder', () => {
    test('the folder is deleted by its full path', async () => {
        await deleteTrackFolder({ fullName: 'Folder/Nested' }, cloudCtx());

        const { options } = findRequest(apiGet, '/mapapi/delete-folder');
        expect(options.params).toEqual({ folderName: 'Folder/Nested', type: 'GPX' });
    });

    test('a server error is shown', async () => {
        apiGet.mockImplementation(async () => ({ data: 'folder is not empty' }));
        const ctx = cloudCtx();

        await deleteTrackFolder({ fullName: 'Folder' }, ctx);

        expect(ctx.setTrackErrorMsg).toHaveBeenCalledWith({ title: 'Delete error', msg: 'folder is not empty' });
    });
});

describe('deleteTracksFromMap', () => {
    test('only tracks shown on the map are hidden', () => {
        const ctx = cloudCtx();
        const shown = { name: 'Shown.gpx', url: 'http://shown' };

        deleteTracksFromMap(ctx, [shown, { name: 'Hidden.gpx' }]);

        const update = ctx.setGpxFiles.mock.calls[0][0];
        const next = update({ 'Shown.gpx': { url: 'http://shown' }, 'Hidden.gpx': { url: null } });
        expect(next['Shown.gpx'].url).toBeNull();
        expect(next['Hidden.gpx'].url).toBeNull();
    });

    test('shared tracks are hidden in their own storage', () => {
        const ctx = cloudCtx();

        deleteTracksFromMap(ctx, [{ name: 'Shared.gpx', url: 'http://shared', sharedWithMe: true }]);

        expect(ctx.setGpxFiles).not.toHaveBeenCalled();
        const update = ctx.setShareWithMeFiles.mock.calls[0][0];
        const next = update({ tracks: { 'Shared.gpx': { url: 'http://shared' } } });
        expect(next.tracks['Shared.gpx'].url).toBeNull();
    });

    test('the open track stops being the selected object', () => {
        const ctx = cloudCtx();
        ctx.selectedGpxFile = { name: 'Shown.gpx' };

        deleteTracksFromMap(ctx, [{ name: 'Shown.gpx', url: 'http://shown' }]);

        expect(ctx.setCurrentObjectType).toHaveBeenCalledWith(null);
    });

    test('hiding a shared track does not close the open own track of the same name', () => {
        const ctx = cloudCtx();
        const ownRun = { name: 'Run.gpx', url: 'http://run' };
        const sharedRun = { ...ownRun, sharedWithMe: true };
        ctx.selectedGpxFile = ownRun;
        ctx.shareWithMeFiles = { tracks: { 'Run.gpx': sharedRun } };

        deleteTracksFromMap(ctx, [sharedRun]);

        expect(ctx.shareWithMeFiles.tracks['Run.gpx'].url).toBeNull();
        expect(ctx.currentObjectType).toBe(OBJECT_TYPE_CLOUD_TRACK);
    });

    test('nothing to hide', () => {
        const ctx = cloudCtx();

        deleteTracksFromMap(ctx, []);

        expect(ctx.setGpxFiles).not.toHaveBeenCalled();
    });
});
