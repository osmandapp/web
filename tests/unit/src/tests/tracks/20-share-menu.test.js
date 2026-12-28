import { act, createElement, useState } from 'react';
import AppContext from '@map/context/AppContext';
import LoginContext from '@map/context/LoginContext';
import ShareFileMenu from '@map/menu/share/ShareFileMenu';
import { getShare } from '@map/manager/track/TracksManager';
import { apiPost } from '@map/util/HttpApi';
import { mountRoot } from '../../util/reactRoot';

const UUID = 'generated-uuid';
const TRACK = { name: 'Shared.gpx', type: 'GPX' };

const shownLink = () => document.getElementById('se-generated-link').textContent;

describe('the Share menu of a track opened from the info panel', () => {
    let view;
    let ctx;

    function Menu() {
        const [shareFile, setShareFile] = useState({ mainFile: TRACK, sharedObj: { file: { id: 7 } } });
        const [shareFilesCache, setShareFilesCache] = useState({});
        const [updatedRequestList, setUpdatedRequestList] = useState([]);
        ctx = {
            shareFile,
            setShareFile,
            shareFilesCache,
            setShareFilesCache,
            updatedRequestList,
            setUpdatedRequestList,
        };

        return createElement(
            LoginContext.Provider,
            { value: {} },
            createElement(AppContext.Provider, { value: ctx }, createElement(ShareFileMenu))
        );
    }

    beforeEach(() => {
        view = mountRoot();
    });

    afterEach(() => view.unmount());

    test('the share type is remembered for a track without an id', async () => {
        await act(async () => view.root.render(createElement(Menu)));

        expect(getShare(TRACK, ctx)).toBe(true);
        expect(getShare({ name: 'Other.gpx', type: 'GPX' }, ctx)).toBeFalsy();
    });

    test('a generated link disappears when the file becomes private and does not come back with a new share', async () => {
        apiPost.mockResolvedValue({ ok: true, json: async () => ({ uuid: UUID }) });
        await act(async () => view.root.render(createElement(Menu)));
        await act(async () => document.getElementById('se-share-generate-link').click());
        expect(shownLink()).toContain(UUID);

        await act(async () => ctx.setShareFile((prev) => ({ ...prev, sharedObj: null })));
        expect(shownLink()).not.toContain(UUID);
        expect(document.getElementById('se-copy-link')).toBeNull();

        await act(async () => ctx.setShareFile((prev) => ({ ...prev, sharedObj: { file: { id: 8 } } })));
        expect(shownLink()).not.toContain(UUID);
    });
});
