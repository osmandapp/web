import {
    getLastUsedColors,
    loadUserPalette,
    markPaletteColorUsed,
    parsePalette,
    saveUserPalette,
    stringifyPalette,
} from '@map/manager/ColorPaletteManager';
import { apiGet, apiPost } from '@map/util/HttpApi';
import { findRequest, findRequests } from '../../util/requests';
import { readGzipText } from '../../util/infoFile';

// user_palette_default.txt as SolidPaletteIO.write leaves it on Android: the most recently used color first,
// the Index of a line is the place of its color in the list the user sees
const ANDROID_PALETTE = [
    '# Index,R,G,B,A',
    '3.0,255,80,32,255',
    '1.0,238,204,34,255',
    '4.0,0,0,255,128',
    '2.0,208,13,13,255',
    '',
].join('\n');

beforeEach(() => {
    localStorage.clear();
    apiGet.mockImplementation(async (url) =>
        url.endsWith('/mapapi/get-color-palette') ? { ok: true, data: ANDROID_PALETTE } : null
    );
    apiPost.mockImplementation(async (url) =>
        url.endsWith('/mapapi/upload-file') ? { ok: true, data: { status: 'ok' } } : null
    );
});

test('the palette file is read and written in the Android order', () => {
    const palette = parsePalette(ANDROID_PALETTE);

    // shown by Index, a translucent color keeps its alpha
    expect(palette.map(({ value }) => value)).toEqual(['#eecc22', '#d00d0d', '#ff5020', '#800000ff']);
    // the quick colors of a track follow the lines of the file
    expect(getLastUsedColors(palette, 3)).toEqual(['#ff5020', '#eecc22', '#800000ff']);
    expect(stringifyPalette(palette)).toBe(ANDROID_PALETTE);
});

test('a color applied to a track goes to the top of the palette file and keeps its place in the list', async () => {
    const ctx = { setNotification: jest.fn(), setUserPalette: jest.fn() };
    await markPaletteColorUsed(ctx, true, '#D00D0D');

    const { body, options } = findRequest(apiPost, '/mapapi/upload-file');
    expect(options.params).toEqual({ name: 'color-palette/user_palette_default.txt', type: 'FILE' });
    expect(await readGzipText(body.get('file'))).toBe(
        ['# Index,R,G,B,A', '2.0,208,13,13,255', '3.0,255,80,32,255', '1.0,238,204,34,255', '4.0,0,0,255,128', ''].join(
            '\n'
        )
    );

    // a color that is not in the palette changes nothing
    apiPost.mockClear();
    await markPaletteColorUsed(ctx, true, '#123456');
    expect(findRequests(apiPost, '/mapapi/upload-file')).toEqual([]);

    // a Free user keeps the palette in the browser, it moves the same way and nothing is sent
    apiPost.mockClear();
    await saveUserPalette(false, parsePalette(ANDROID_PALETTE));
    await markPaletteColorUsed(ctx, false, '#eecc22');
    expect(getLastUsedColors(await loadUserPalette(false), 2)).toEqual(['#eecc22', '#ff5020']);
    expect(findRequests(apiPost, '/mapapi/upload-file')).toEqual([]);
});
