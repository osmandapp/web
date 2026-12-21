import { apiGet } from '../util/HttpApi';
import i18n from 'i18next';
import { parseColorToRgba, toColorString } from '../util/ColorUtil';
import { compressStringToBlob } from '../util/GzipCompression';
import { uploadFileToCloud } from './track/SaveTrackManager';

const COLOR_PALETTE_FILE = 'color-palette/user_palette_default.txt';
const COLOR_PALETTE_TYPE = 'FILE';
const PALETTE_HEADER = '# Index,R,G,B,A';
const LOCAL_PALETTE_KEY = 'osmand_color_palette';

// Each entry: { id, value, lastUsed }
export function parsePalette(text) {
    if (!text) return [];
    const now = Date.now();

    return text
        .split('\n')
        .filter((line) => line.trim() && !line.startsWith('#'))
        .map((line, lineIndex) => {
            const parts = line.split(',');
            if (parts.length < 4) return null;
            const id = Number.parseInt(parts[0], 10);
            const r = Number.parseInt(parts[1], 10);
            const g = Number.parseInt(parts[2], 10);
            const b = Number.parseInt(parts[3], 10);
            const a = parts.length >= 5 ? Number.parseInt(parts[4], 10) : 255;
            if (!Number.isFinite(id)) return null;

            return { id, value: toColorString(r, g, b, a), lastUsed: now - lineIndex };
        })
        .filter(Boolean)
        .sort((x, y) => x.id - y.id);
}

export function stringifyPalette(items) {
    const lines = [PALETTE_HEADER];
    items
        .map((item, index) => ({ ...item, index: index + 1 }))
        .sort(byLastUsed)
        .forEach(({ value, index }) => {
            const { r, g, b, a } = parseColorToRgba(value) ?? { r: 0, g: 0, b: 0, a: 255 };
            lines.push(`${index}.0,${r},${g},${b},${a}`);
        });

    return lines.join('\n') + '\n';
}

export function getLastUsedColors(items, count) {
    return [...items]
        .sort(byLastUsed)
        .slice(0, count)
        .map(({ value }) => value);
}

export function isSameColor(a, b) {
    const x = a && parseColorToRgba(a);
    const y = b && parseColorToRgba(b);

    return !!x && !!y && x.r === y.r && x.g === y.g && x.b === y.b && x.a === y.a;
}

async function loadColorPalette() {
    const resp = await apiGet(`${process.env.REACT_APP_USER_API_SITE}/mapapi/get-color-palette`, {});
    if (!resp?.ok) {
        return null;
    }

    return parsePalette(resp.data);
}

async function saveColorPalette(items, setNotification) {
    try {
        const params = { name: COLOR_PALETTE_FILE, type: COLOR_PALETTE_TYPE };
        const res = await uploadFileToCloud({
            blob: compressStringToBlob(stringifyPalette(items)),
            fileName: COLOR_PALETTE_FILE,
            params,
        });
        if (res?.ok && res?.data?.status === 'ok') {
            return true;
        }
        setNotification?.({
            text: i18n.t('web:color_palette_save_failed'),
            severity: 'error',
        });
        return false;
    } catch (e) {
        setNotification?.({
            text: i18n.t('web:color_palette_save_failed'),
            severity: 'error',
        });
        return false;
    }
}

export function nextPaletteId(items) {
    return Math.max(0, ...(items ?? []).map((item) => item.id)) + 1;
}

function loadLocalPalette() {
    try {
        const raw = localStorage.getItem(LOCAL_PALETTE_KEY);
        if (!raw) return [];
        return JSON.parse(raw);
    } catch {
        return [];
    }
}

function saveLocalPalette(items) {
    try {
        localStorage.setItem(LOCAL_PALETTE_KEY, JSON.stringify(items));
    } catch {
        // localStorage unavailable — silently ignore
    }
}

function clearLocalPalette() {
    localStorage.removeItem(LOCAL_PALETTE_KEY);
}

export async function loadUserPalette(isPro, setNotification) {
    const localColors = loadLocalPalette();
    if (!isPro) {
        return localColors;
    }
    const cloudColors = await loadColorPalette();
    if (!cloudColors || localColors.length === 0) {
        return cloudColors;
    }
    // Migrate local colors to cloud: merge, deduplicate by value, cloud takes priority
    const merged = mergeColors(cloudColors, localColors);
    if (await saveColorPalette(merged, setNotification)) {
        clearLocalPalette();
    }

    return merged;
}

export async function saveUserPalette(isPro, items, setNotification) {
    if (isPro) {
        return saveColorPalette(items, setNotification);
    }
    saveLocalPalette(items);

    return true;
}

export async function markPaletteColorUsed(ctx, isPro, color) {
    const items = await loadUserPalette(isPro, ctx.setNotification);
    if (items?.some((item) => isSameColor(item.value, color))) {
        const marked = markColorUsed(items, color);
        if (await saveUserPalette(isPro, marked, ctx.setNotification)) {
            ctx.setUserPalette((palette) => palette && { ...palette, colors: marked });
        }
    }
}

function markColorUsed(items, color) {
    const lastUsed = Math.max(Date.now(), ...items.map((item) => (item.lastUsed ?? 0) + 1));

    return items.map((item) => (isSameColor(item.value, color) ? { ...item, lastUsed } : item));
}

function mergeColors(cloudColors, localColors) {
    const cloudValues = new Set(cloudColors.map((c) => c.value));
    const localOnly = localColors.filter((c) => !cloudValues.has(c.value));
    const merged = [...cloudColors, ...localOnly];

    return merged.map((c, i) => ({ ...c, id: i + 1 }));
}

function byLastUsed(x, y) {
    return (y.lastUsed ?? 0) - (x.lastUsed ?? 0);
}
