import {
    getEffectiveTrackAppearance,
    getTrackAppearance,
    TRACK_WIDTH_BOLD,
    TRACK_WIDTH_MEDIUM,
    TRACK_WIDTH_THIN,
} from '@map/manager/track/TrackAppearanceManager';
import { saveTrackAppearance } from '@map/manager/track/SaveTrackManager';
import { apiGet, apiPost } from '@map/util/HttpApi';
import { findRequest, findRequests } from '../../util/requests';
import { readGzipText, readUploadedInfo } from '../../util/infoFile';
import { CLOUD_TRACK_NAME, createCtx, createInfoFile, createTrack } from '../../util/fixtures/tracks';

const UPDATE_TIME = 1800000000000;
const PREV_UPDATE_TIME = 1700000000000;
const GPX = '<gpx><trk><name>Track</name></trk></gpx>';

// .info as Android leaves it: appearance next to the other track settings the web does not edit
const ANDROID_INFO = {
    type: 'GPX',
    subtype: 'gpx',
    file: '/tracks/Folder/Track.gpx',
    color: '#00FF00',
    width: 'thin',
    split_type: 'distance',
    split_interval: 1000.0,
};

function mockCloud({ info = ANDROID_INFO, gpx = GPX } = {}) {
    apiGet.mockImplementation(async (url) => {
        if (url.includes(encodeURIComponent(CLOUD_TRACK_NAME + '.info'))) {
            return info ? { ok: true, text: async () => JSON.stringify(info) } : { ok: false };
        }
        if (url.includes(encodeURIComponent(CLOUD_TRACK_NAME))) {
            return { ok: true, data: new Blob([gpx]) };
        }

        return null;
    });
    apiPost.mockImplementation(async (url) => {
        if (url.endsWith('/mapapi/update-info')) {
            return { data: { updatetime: UPDATE_TIME } };
        }
        if (url.endsWith('/mapapi/upload-file')) {
            return { data: { status: 'ok' } };
        }

        return null;
    });
}

// the track is in listFiles with its .info, so nothing else is refreshed after the save
function createCloudCtx({ listedInfo = ANDROID_INFO } = {}) {
    const infoFile = createInfoFile({ updatetimems: PREV_UPDATE_TIME, data: listedInfo });

    return createCtx({
        track: createTrack({ name: CLOUD_TRACK_NAME, pointsGroups: {} }),
        uniqueFiles: [{ name: CLOUD_TRACK_NAME }, infoFile],
    });
}

test('Apply writes the appearance into .info as Android does and uploads the same GPX again', async () => {
    mockCloud();

    const saved = await saveTrackAppearance(createCloudCtx(), CLOUD_TRACK_NAME, {
        color: '#ff5020',
        width: TRACK_WIDTH_BOLD,
        showArrows: true,
        showStartFinish: false,
    });

    expect(saved).toBe(true);
    const { params, info } = await readUploadedInfo(apiPost);
    expect(params).toEqual({ name: 'Folder/Track.gpx.info', updatetime: PREV_UPDATE_TIME });
    // KAlgorithms.colorToString writes upper case, the flags are json booleans; settings the web does not edit stay
    expect(info).toEqual({
        ...ANDROID_INFO,
        color: '#FF5020',
        width: 'bold',
        show_arrows: true,
        show_start_finish: false,
    });

    // a new version of the GPX makes the other devices read the new .info, as after a change on Android
    const upload = findRequest(apiPost, '/mapapi/upload-file');
    expect(upload.options.params).toEqual({ type: 'GPX', name: CLOUD_TRACK_NAME });
    expect(await readGzipText(upload.body.get('file'))).toBe(GPX);
    const urls = apiPost.mock.calls.map(([url]) => url);
    expect(urls.findIndex((url) => url.endsWith('/update-info'))).toBeLessThan(
        urls.findIndex((url) => url.endsWith('/upload-file'))
    );
});

test('Reset to default removes the appearance from .info and keeps the other settings', async () => {
    mockCloud();

    await saveTrackAppearance(createCloudCtx(), CLOUD_TRACK_NAME, {
        color: undefined,
        width: undefined,
        showArrows: undefined,
        showStartFinish: undefined,
    });

    const { info } = await readUploadedInfo(apiPost);
    expect(info).toEqual({
        type: 'GPX',
        subtype: 'gpx',
        file: '/tracks/Folder/Track.gpx',
        split_type: 'distance',
        split_interval: 1000.0,
    });
});

test('a .info that cannot be downloaded is taken from the file list, and is never overwritten blindly', async () => {
    mockCloud({ info: null });

    await saveTrackAppearance(createCloudCtx(), CLOUD_TRACK_NAME, { width: TRACK_WIDTH_BOLD });

    const { info } = await readUploadedInfo(apiPost);
    expect(info).toEqual({ ...ANDROID_INFO, width: 'bold' });

    // nothing to keep the other settings from: neither the .info nor the file list has it
    apiPost.mockClear();
    const ctx = createCloudCtx({ listedInfo: null });

    const saved = await saveTrackAppearance(ctx, CLOUD_TRACK_NAME, { width: TRACK_WIDTH_BOLD });

    expect(saved).toBe(false);
    expect(findRequests(apiPost, '/mapapi/update-info')).toEqual([]);
    expect(findRequests(apiPost, '/mapapi/upload-file')).toEqual([]);
    expect(ctx.trackErrorMsg).toEqual(expect.objectContaining({ title: expect.any(String) }));
});

test('the appearance of .info wins over the GPX tags in every format Android has written', () => {
    const gpx = { color: '#00ff00', width: TRACK_WIDTH_THIN, showArrows: false, showStartFinish: true };

    expect(
        getTrackAppearance({
            info: { color: '#FF5020', width: 'bold', show_arrows: true, show_start_finish: false },
            trackAppearance: gpx,
        })
    ).toEqual({ color: '#FF5020', width: 'bold', showArrows: true, showStartFinish: false });
    // before 2025-04-30 Android wrote the color as a packed ARGB int; optBoolean also reads the flags from strings
    expect(
        getTrackAppearance({
            info: { color: 0xff008000 | 0, show_arrows: 'true', show_start_finish: 'false' },
            trackAppearance: gpx,
        })
    ).toEqual({ color: '#008000', width: TRACK_WIDTH_THIN, showArrows: true, showStartFinish: false });
    // a .info with the color and the width left unset falls back to the GPX
    expect(getTrackAppearance({ info: { color: '#00000000', width: '' }, trackAppearance: gpx })).toEqual(gpx);
    expect(getTrackAppearance({ trackAppearance: gpx })).toEqual(gpx);
});

test('a track without appearance is drawn with the Android defaults', () => {
    // GpxParameter: SHOW_ARROWS false, SHOW_START_FINISH true; the web draws an unset width as medium
    expect(getEffectiveTrackAppearance(getTrackAppearance({}))).toEqual({
        color: undefined,
        width: TRACK_WIDTH_MEDIUM,
        showArrows: false,
        showStartFinish: true,
    });
    expect(
        getEffectiveTrackAppearance({ color: '#ff5020', width: '12', showArrows: true, showStartFinish: false })
    ).toEqual({ color: '#ff5020', width: '12', showArrows: true, showStartFinish: false });
});
