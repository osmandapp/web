import { act, createElement } from 'react';
import AppContext from '@map/context/AppContext';
import FavoriteGroupUploader from '@map/frame/util/FavoriteGroupUploader';
// both dialogs of the uploader are this one stub, the import-as-track dialog is the call with a fileName
import ImportDialog from '@map/dialogs/favorites/ImportAsTrackDialog';
import TracksManager from '@map/manager/track/TracksManager';
import { apiGet, apiPost } from '@map/util/HttpApi';
import { fakeIndexedDbStore } from '../../util/indexedDb';
import { flush } from '../../util/login';
import { mountRoot } from '../../util/reactRoot';
import { findRequests } from '../../util/requests';

const ADD_GROUP = '/mapapi/fav/add-group';
const LIST_FILES = '/mapapi/list-files';

function favoritesFile(groupName) {
    return {
        pointsGroups: { [groupName]: { name: groupName, ext: { name: groupName }, points: [] } },
        wpts: [{ lat: 50.45, lon: 30.52, name: 'Point', category: groupName }],
    };
}

const trackWithoutWaypoints = { pointsGroups: {}, wpts: [], tracks: [{ points: [{ lat: 50.45, lon: 30.52 }] }] };

function fakeCloud({ saveFails = false } = {}) {
    const files = [];
    apiPost.mockImplementation(async (url, data, options) => {
        if (saveFails || !url.endsWith(ADD_GROUP)) {
            return { data: null };
        }
        const name = `favorites-${options.params.groupName}.gpx`;
        const file = { name, type: 'FAVOURITES', userid: 1, updatetimems: 1000 + files.length };
        files.push(file);

        return { data: file };
    });
    apiGet.mockImplementation(async (url) =>
        url.endsWith(LIST_FILES)
            ? { json: async () => ({ uniqueFiles: [...files] }) }
            : { ok: true, text: async () => '<gpx/>' }
    );
}

function fakeReading(picked) {
    jest.spyOn(TracksManager, 'getTrackData').mockImplementation(async (file) => {
        const groupName = file.name.match(/^favorites-(.*)\.gpx$/)?.[1];

        return groupName ? favoritesFile(groupName) : picked[file.name];
    });
}

async function settle() {
    for (let i = 0; i < 20; i++) {
        await flush();
    }
}

describe('importing favorite groups from files', () => {
    let view;
    let ctx;

    async function pick(names) {
        const input = document.getElementById('se-upload-fav-group');
        Object.defineProperty(input, 'files', { value: names.map((name) => new File(['<gpx/>'], name)) });
        await act(async () => input.dispatchEvent(new Event('change', { bubbles: true })));
        await settle();
    }

    beforeEach(() => {
        fakeIndexedDbStore();
        ctx = {
            favorites: { groups: [], mapObjs: {} },
            listFiles: {},
            setFavLoading: jest.fn(),
            setFavorites: jest.fn(),
            setTrackErrorMsg: jest.fn(),
            setListFiles: jest.fn(),
            setUpdateFiles: jest.fn(),
            setUpdateMarkers: jest.fn(),
        };
        view = mountRoot();
        act(() =>
            view.root.render(createElement(AppContext.Provider, { value: ctx }, createElement(FavoriteGroupUploader)))
        );
    });

    afterEach(() => view.unmount());

    test('every group of the picked files is saved, the list is refreshed once', async () => {
        const groupNames = ['Trips', 'Lakes', 'Cafes'];
        fakeCloud();
        fakeReading(Object.fromEntries(groupNames.map((name) => [`${name}.gpx`, favoritesFile(name)])));

        await pick(groupNames.map((name) => `${name}.gpx`));

        expect(findRequests(apiPost, ADD_GROUP)).toHaveLength(3);
        expect(findRequests(apiGet, LIST_FILES)).toHaveLength(1);
        expect(ctx.setUpdateMarkers).toHaveBeenCalledTimes(1);
        expect(ctx.setUpdateMarkers.mock.calls[0][0].groups.map((g) => g.name).sort()).toEqual([...groupNames].sort());
        expect(ctx.setFavLoading).toHaveBeenLastCalledWith(false);
    });

    test('when no group is saved the list stays as it was', async () => {
        fakeCloud({ saveFails: true });
        fakeReading({ 'Trips.gpx': favoritesFile('Trips'), 'Lakes.gpx': favoritesFile('Lakes') });

        await pick(['Trips.gpx', 'Lakes.gpx']);

        expect(findRequests(apiPost, ADD_GROUP)).toHaveLength(2);
        expect(ctx.setTrackErrorMsg).toHaveBeenCalledTimes(2);
        expect(findRequests(apiGet, LIST_FILES)).toHaveLength(0);
        expect(ctx.setFavorites).not.toHaveBeenCalled();
        expect(ctx.setFavLoading).toHaveBeenLastCalledWith(false);
    });

    test('a file without waypoints keeps the loading on until the import-as-track dialog closes', async () => {
        fakeCloud();
        fakeReading({ 'Run.gpx': trackWithoutWaypoints });

        await pick(['Run.gpx']);

        const dialog = ImportDialog.mock.calls.map(([props]) => props).findLast((props) => props.fileName);
        expect(dialog.fileName).toBe('Run.gpx');
        expect(ctx.setFavLoading).not.toHaveBeenCalledWith(false);

        await act(async () => dialog.setOpenDialog(false));

        expect(ctx.setFavLoading).toHaveBeenLastCalledWith(false);
        expect(findRequests(apiPost, ADD_GROUP)).toHaveLength(0);
    });
});
