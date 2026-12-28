import { act, createElement } from 'react';
import {
    changeShareTypeFile,
    deleteSharedWithMe,
    getShareFileInfo,
    groupUsersByAccess,
    saveSharedFileToCloud,
    updateRequests,
    updateUserRequests,
} from '@map/manager/ShareManager';
import { loadShareFiles, useInitialFilesLoad } from '@map/util/hooks/useInitialFilesLoad';
import { getShare, TRACK_VISIBLE_FLAG } from '@map/manager/track/TracksManager';
import { apiGet, apiPost } from '@map/util/HttpApi';
import { createCtx, LOGGED_IN } from '../../util/fixtures/tracks';
import { mountRoot } from '../../util/reactRoot';
import { findRequest } from '../../util/requests';

const TRACK = { name: 'Folder/Shared.gpx', type: 'GPX', id: 7 };
const OTHER_SHARE_FILE = { mainFile: { name: 'Other.gpx', type: 'GPX', id: 8 }, sharedObj: { file: { id: 8 } } };

function response(body) {
    return { ok: true, json: async () => body, text: async () => JSON.stringify(body) };
}

/** get-shared-with-me answers with UserFilesResults, the same shape as list-files. A null stands for a failed request. */
function sharedWithMe({ tracks = { uniqueFiles: [] }, favorites = { uniqueFiles: [] } } = {}) {
    apiGet.mockImplementation(async (url, options) => {
        if (url.endsWith('/share/get-shared-with-me')) {
            const files = options.params.type === 'GPX' ? tracks : favorites;
            return files === null ? { ok: false } : response(files);
        }

        return response({});
    });
}

function shareCtx({ file = TRACK, sharedObj = null } = {}) {
    const ctx = {
        shareFilesCache: {},
        setShareFilesCache: jest.fn((update) => {
            ctx.shareFilesCache = update(ctx.shareFilesCache);
        }),
        shareFile: { mainFile: file, sharedObj },
        updatedRequestList: [],
        setUpdatedRequestList: jest.fn((update) => {
            ctx.updatedRequestList = typeof update === 'function' ? update(ctx.updatedRequestList) : update;
        }),
        setShareFile: jest.fn((update) => {
            ctx.shareFile = typeof update === 'function' ? update(ctx.shareFile) : update;
        }),
    };

    return ctx;
}

describe('loadShareFiles', () => {
    test('shared tracks are stored by name and marked as shared', async () => {
        sharedWithMe({ tracks: { uniqueFiles: [{ name: 'Folder/Shared.gpx', type: 'GPX' }] } });
        const setShareWithMeFiles = jest.fn((update) => update({}));

        await loadShareFiles(setShareWithMeFiles);

        const { tracks } = setShareWithMeFiles.mock.results[0].value;
        expect(tracks['Folder/Shared.gpx']).toMatchObject({ name: 'Folder/Shared.gpx', sharedWithMe: true });
    });

    test('only gpx files become shared tracks', async () => {
        sharedWithMe({
            tracks: {
                uniqueFiles: [
                    { name: 'Shared.gpx', type: 'GPX' },
                    { name: 'Shared.gpx.info', type: 'GPX' },
                ],
            },
        });
        const setShareWithMeFiles = jest.fn((update) => update({}));

        await loadShareFiles(setShareWithMeFiles);

        expect(Object.keys(setShareWithMeFiles.mock.results[0].value.tracks)).toEqual(['Shared.gpx']);
    });

    test('shared favorites are returned marked as shared', async () => {
        sharedWithMe({ favorites: { uniqueFiles: [{ name: 'favorites/fav.gpx', type: 'FAVOURITES' }] } });
        const setShareWithMeFiles = jest.fn((update) => update({}));

        const favorites = await loadShareFiles(setShareWithMeFiles);

        expect(favorites).toEqual([{ name: 'favorites/fav.gpx', type: 'FAVOURITES', sharedWithMe: true }]);
    });

    test('nothing shared with the user gives an empty storage', async () => {
        sharedWithMe();
        const setShareWithMeFiles = jest.fn((update) => update({}));

        const favorites = await loadShareFiles(setShareWithMeFiles);

        expect(setShareWithMeFiles.mock.results[0].value.tracks).toEqual({});
        expect(favorites).toEqual([]);
    });

    test('a failed tracks request keeps the shared favorites', async () => {
        sharedWithMe({ tracks: null, favorites: { uniqueFiles: [{ name: 'favorites/fav.gpx' }] } });
        const setShareWithMeFiles = jest.fn((update) => update({}));

        const favorites = await loadShareFiles(setShareWithMeFiles);

        expect(setShareWithMeFiles.mock.results[0].value.tracks).toEqual({});
        expect(favorites.map((f) => f.name)).toEqual(['favorites/fav.gpx']);
    });

    test('a failed favorites request keeps the shared tracks', async () => {
        sharedWithMe({ tracks: { uniqueFiles: [{ name: 'Shared.gpx', type: 'GPX' }] }, favorites: null });
        const setShareWithMeFiles = jest.fn((update) => update({}));

        const favorites = await loadShareFiles(setShareWithMeFiles);

        const stored = setShareWithMeFiles.mock.results[0].value;
        expect(Object.keys(stored.tracks)).toEqual(['Shared.gpx']);
        expect(favorites).toEqual([]);
    });
});

describe('useInitialFilesLoad', () => {
    test('a recent track without details is shared as in the file list', async () => {
        localStorage.setItem(TRACK_VISIBLE_FLAG, JSON.stringify({ old: [TRACK.name], new: [], open: [] }));
        const uniqueFiles = [{ ...TRACK, details: { share: true } }];
        apiGet.mockImplementation(async (url) =>
            response(url.endsWith('/mapapi/list-files') ? { uniqueFiles } : { uniqueFiles: [] })
        );
        const ctx = createCtx();
        function Loader() {
            useInitialFilesLoad({ ...ctx, ...LOGGED_IN });

            return null;
        }
        const view = mountRoot();

        await act(async () => view.root.render(createElement(Loader)));
        view.unmount();

        const [recentTrack] = ctx.setVisibleTracks.mock.calls[0][0].old;
        expect(recentTrack.name).toBe(TRACK.name);
        expect(getShare(recentTrack, ctx)).toBe(true);
    });
});

describe('getShareFileInfo', () => {
    test('a file that is not shared is not requested', async () => {
        const ctx = shareCtx();

        await getShareFileInfo({ file: TRACK, ctx });

        expect(apiGet).not.toHaveBeenCalled();
        expect(ctx.shareFile).toEqual({ mainFile: TRACK, sharedObj: null });
    });

    test('the share info of a shared file is loaded', async () => {
        const file = { ...TRACK, details: { share: true } };
        const ctx = shareCtx({ file });
        apiGet.mockResolvedValue(response({ file: { id: 7 } }));

        await getShareFileInfo({ file, ctx });

        const { options } = findRequest(apiGet, '/share/get-share-file-info');
        expect(options).toEqual({
            abortControllerKey: 'share-file-info',
            params: { fileName: file.name, fileType: 'GPX', createIfNotExists: true },
        });
        expect(ctx.shareFile.sharedObj).toEqual({ file: { id: 7 } });
    });
});

describe('changeShareTypeFile', () => {
    test('the new access type is sent and the file is updated', async () => {
        const ctx = shareCtx({ sharedObj: { file: { id: 7, shareType: 'private' } } });
        apiGet.mockResolvedValue(response({ id: 7, shareType: 'public' }));

        await changeShareTypeFile({ file: TRACK, shareType: 'public', ctx });

        const { options } = findRequest(apiGet, '/share/change-share-type');
        expect(options.params).toEqual({
            filePath: TRACK.name,
            fileType: 'GPX',
            shareType: 'public',
            createIfNotExists: true,
        });
        expect(ctx.shareFile.sharedObj.file).toEqual({ id: 7, shareType: 'public' });
    });

    test('a file deleted meanwhile drops the share info', async () => {
        const ctx = shareCtx({ sharedObj: { file: { id: 7 } } });
        apiGet.mockResolvedValue({ ok: true, text: async () => 'file was deleted' });

        await changeShareTypeFile({ file: TRACK, shareType: 'public', ctx });

        expect(ctx.shareFile).toEqual({ mainFile: TRACK, sharedObj: null });
    });

    test('a late answer does not reopen a closed menu or change another file', async () => {
        for (const answer of [response({ id: 7 }), { ok: true, text: async () => 'file was deleted' }]) {
            for (const shownLater of [null, OTHER_SHARE_FILE]) {
                const ctx = shareCtx({ sharedObj: { file: { id: 7 } } });
                apiGet.mockImplementation(async () => {
                    ctx.shareFile = shownLater;

                    return answer;
                });

                await changeShareTypeFile({ file: TRACK, shareType: 'public', ctx });

                expect(ctx.shareFile).toEqual(shownLater);
            }
        }
    });

    test('the share state follows the answer, not the request, even if the menu is closed', async () => {
        const ctx = shareCtx();
        const change = async (shareType, ok) => {
            apiGet.mockImplementation(async () => {
                ctx.shareFile = null;

                return { ok, text: async () => 'file was deleted' };
            });
            await changeShareTypeFile({ file: TRACK, shareType, ctx });

            return !!getShare(TRACK, ctx);
        };

        expect(await change('request', false)).toBe(false);
        expect(await change('request', true)).toBe(true);
        expect(await change('private', false)).toBe(true);
        expect(await change('private', true)).toBe(false);
    });

    test('a private track opened from the info panel does not hide the share of other files', async () => {
        // preparedGpxFile builds the tracks of the info panel without an id
        const opened = { name: 'favorites.gpx', type: 'GPX' };
        const ownShared = { name: 'Shared.gpx', type: 'GPX', details: { share: true } };
        const sameNameFromOther = { ...opened, sharedWithMe: true, details: { share: true } };
        const sameNameGroup = { ...opened, type: 'FAVOURITES', details: { share: true } };
        const ctx = shareCtx({ file: opened });
        apiGet.mockResolvedValue({ ok: true, text: async () => 'file was deleted' });

        await changeShareTypeFile({ file: opened, shareType: 'private', ctx });

        expect(getShare({ ...opened, id: 7, details: { share: true } }, ctx)).toBe(false);
        expect(getShare(ownShared, ctx)).toBe(true);
        expect(getShare(sameNameFromOther, ctx)).toBe(true);
        expect(getShare(sameNameGroup, ctx)).toBe(true);
    });
});

describe('access requests', () => {
    test('the requests are sent as a map of id to access type', async () => {
        apiPost.mockResolvedValue(response({ id: 7 }));

        await updateRequests(
            [
                { id: 1, type: 'approved' },
                { id: 2, type: 'blocked' },
            ],
            7
        );

        const { body, options } = findRequest(apiPost, '/share/update-requests');
        expect(body).toEqual({ 1: 'approved', 2: 'blocked' });
        expect(options.params).toEqual({ fileId: 7 });
    });

    test('the updated file replaces the current one and the list is cleared', async () => {
        const ctx = shareCtx({ sharedObj: { file: { id: 7 } } });
        ctx.updatedRequestList = [{ id: 1, fileId: 7, type: 'approved' }];
        apiPost.mockResolvedValue(response({ id: 7, requests: [] }));

        await updateUserRequests(ctx);

        expect(ctx.updatedRequestList).toEqual([]);
        expect(ctx.shareFile.sharedObj.file).toEqual({ id: 7, requests: [] });
    });

    test('a late answer does not reopen a closed menu or change another file', async () => {
        for (const shownLater of [null, OTHER_SHARE_FILE]) {
            const ctx = shareCtx({ sharedObj: { file: { id: 7 } } });
            ctx.updatedRequestList = [{ id: 1, fileId: 7, type: 'blocked' }];
            apiPost.mockImplementation(async () => {
                ctx.shareFile = shownLater;

                return response({ id: 7, requests: [] });
            });

            await updateUserRequests(ctx);

            expect(ctx.shareFile).toEqual(shownLater);
        }
    });

    test('a decision made while the request is running stays in the list', async () => {
        const ctx = shareCtx({ sharedObj: { file: { id: 7 } } });
        const sent = { id: 1, fileId: 7, type: 'blocked' };
        const added = { id: 2, fileId: 7, type: 'approved' };
        ctx.updatedRequestList = [sent];
        apiPost.mockImplementation(async () => {
            ctx.updatedRequestList = [sent, added];

            return response({ id: 7 });
        });

        await updateUserRequests(ctx);

        expect(ctx.updatedRequestList).toEqual([added]);
    });

    test('decisions are sent to the file they were made for, whatever is shown now', async () => {
        const ctx = shareCtx();
        ctx.shareFile = null;
        ctx.updatedRequestList = [
            { id: 1, fileId: 7, type: 'approved' },
            { id: 2, fileId: 8, type: 'blocked' },
        ];
        apiPost.mockImplementation(async (url, body, options) => response({ id: options.params.fileId }));

        await updateUserRequests(ctx);

        expect(apiPost.mock.calls.map(([, body, { params }]) => [params.fileId, body])).toEqual([
            [7, { 1: 'approved' }],
            [8, { 2: 'blocked' }],
        ]);
        expect(ctx.updatedRequestList).toEqual([]);
    });

    test('decisions are not sent twice while the request is running, a failed request can be repeated', async () => {
        const ctx = shareCtx();
        ctx.updatedRequestList = [
            { id: 1, fileId: 7, type: 'approved' },
            { id: 2, fileId: 8, type: 'blocked' },
        ];
        apiPost.mockResolvedValue({ ok: false });

        await Promise.all([updateUserRequests(ctx), updateUserRequests(ctx)]);
        expect(apiPost).toHaveBeenCalledTimes(2);
        expect(ctx.updatedRequestList).toHaveLength(2);

        await updateUserRequests(ctx);
        expect(apiPost).toHaveBeenCalledTimes(4);
    });

    test('a decision skipped during a failed request gets a new list, so it is sent later', async () => {
        const ctx = shareCtx();
        const sent = { id: 1, fileId: 7, type: 'blocked' };
        const listWithSkipped = [sent, { id: 2, fileId: 7, type: 'approved' }];
        ctx.updatedRequestList = [sent];
        apiPost.mockImplementation(async () => {
            ctx.updatedRequestList = listWithSkipped;

            return { ok: false };
        });

        await updateUserRequests(ctx);

        expect(ctx.updatedRequestList).toEqual(listWithSkipped);
        expect(ctx.updatedRequestList).not.toBe(listWithSkipped);
    });

    test('a user approved while another one is being blocked does not come back to pending', async () => {
        const first = { id: 1, name: 'first', access: 'PENDING' };
        const second = { id: 2, name: 'second', access: 'PENDING' };
        const reader = { id: 3, name: 'reader', access: 'READ' };
        const ctx = shareCtx({ sharedObj: { file: { id: 7, accessRecords: [first, second, reader] } } });
        const users = () => groupUsersByAccess(ctx.shareFile.sharedObj.file, ctx.updatedRequestList);
        const decided = { approved: [second, reader], pending: [], blocked: [first] };
        ctx.updatedRequestList = [
            { id: 1, fileId: 7, type: 'blocked' },
            { id: 2, fileId: 8, type: 'blocked' },
        ];
        expect(users()).toEqual({ approved: [reader], pending: [second], blocked: [first] });

        ctx.updatedRequestList = [{ id: 1, fileId: 7, type: 'blocked' }];
        const blockedFirst = { ...first, access: 'BLOCKED' };
        apiPost.mockImplementation(async () => {
            ctx.updatedRequestList = [...ctx.updatedRequestList, { id: 2, fileId: 7, type: 'approved' }];
            expect(users()).toEqual(decided);

            return response({ id: 7, accessRecords: [blockedFirst, second, reader] });
        });

        await updateUserRequests(ctx);

        expect(users()).toEqual({ ...decided, blocked: [blockedFirst] });
    });

    test('an empty list is not sent', async () => {
        await updateUserRequests(shareCtx());

        expect(apiPost).not.toHaveBeenCalled();
    });
});

describe('shared files of other users', () => {
    test('a file is removed from the shared with me list', async () => {
        apiPost.mockResolvedValue({ ok: true });

        expect(await deleteSharedWithMe(TRACK.name, 'GPX')).toBe(true);
        const { body, options } = findRequest(apiPost, '/share/remove-shared-with-me-file');
        expect(body).toBe(TRACK.name);
        expect(options.params).toEqual({ type: 'GPX' });
    });

    test('a failed removal is reported', async () => {
        apiPost.mockResolvedValue({ ok: false });

        expect(await deleteSharedWithMe(TRACK.name, 'GPX')).toBe(false);
    });

    test('a shared file is saved to the cloud under a new name', async () => {
        apiPost.mockResolvedValue({ ok: true });

        await saveSharedFileToCloud(TRACK, 'Folder/My copy.gpx');

        const { body, options } = findRequest(apiPost, '/share/save-shared-file');
        expect(body).toEqual([TRACK.name, 'Folder/My copy.gpx']);
        expect(options.params).toEqual({ type: 'GPX' });
    });
});
