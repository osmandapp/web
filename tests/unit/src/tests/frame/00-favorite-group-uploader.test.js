import { act, createElement } from 'react';
import AppContext from '@map/context/AppContext';
import FavoriteGroupUploader from '@map/frame/util/FavoriteGroupUploader';
import TracksManager from '@map/manager/track/TracksManager';
import { apiGet, apiPost } from '@map/util/HttpApi';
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

function fakeCloud() {
    const files = [];
    apiPost.mockImplementation(async (url, data, options) => {
        if (!url.endsWith(ADD_GROUP)) {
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

test('every group of the picked files is saved, the list of favorites is refreshed once', async () => {
    const groupNames = ['Trips', 'Lakes', 'Cafes'];
    fakeCloud();
    fakeReading(Object.fromEntries(groupNames.map((name) => [`${name}.gpx`, favoritesFile(name)])));
    const ctx = {
        favorites: { groups: [], mapObjs: {} },
        listFiles: {},
        setFavLoading: jest.fn(),
        setTrackErrorMsg: jest.fn(),
        setListFiles: jest.fn(),
        setShareFilesCache: jest.fn(),
        setUpdateFiles: jest.fn(),
        setUpdateMarkers: jest.fn(),
    };
    const view = mountRoot();
    act(() =>
        view.root.render(createElement(AppContext.Provider, { value: ctx }, createElement(FavoriteGroupUploader)))
    );

    const input = document.getElementById('se-upload-fav-group');
    Object.defineProperty(input, 'files', { value: groupNames.map((name) => new File(['<gpx/>'], `${name}.gpx`)) });
    await act(async () => input.dispatchEvent(new Event('change', { bubbles: true })));
    for (let i = 0; i < 20; i++) {
        await flush();
    }
    view.unmount();

    expect(findRequests(apiPost, ADD_GROUP)).toHaveLength(3);
    expect(findRequests(apiGet, LIST_FILES)).toHaveLength(1);
    expect(ctx.setUpdateMarkers).toHaveBeenCalledTimes(1);
    expect(ctx.setUpdateMarkers.mock.calls[0][0].groups.map((g) => g.name).sort()).toEqual([...groupNames].sort());
    expect(ctx.setFavLoading).toHaveBeenLastCalledWith(false);
});
