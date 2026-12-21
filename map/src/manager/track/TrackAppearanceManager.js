import { apiPost } from '../../util/HttpApi';
import { getResolvedPointsGroups, INFO_FILE_EXT, GPX_FILE_TYPE, isSameTrack, preparedGpxFile } from './TracksManager';
import { isCloudTrack, isLocalTrack } from '../../context/AppContext';
import { saveTrackToLocalStorage } from '../../context/LocalTrackStorage';
import isEmpty from 'lodash-es/isEmpty';
import { numberToColorString } from '../../util/ColorUtil';
import Utils from '../../util/Utils';

const VISIBILITY_DEBOUNCE_MS = 1000;
const TRACKS_PREFIX = '/tracks/';

export const TRACK_WIDTH_THIN = 'thin';
export const TRACK_WIDTH_MEDIUM = 'medium';
export const TRACK_WIDTH_BOLD = 'bold';
export const TRACK_WIDTH_CUSTOM_MIN = 1;
export const TRACK_WIDTH_CUSTOM_MAX = 24;

const INFO_COLOR = 'color';
const INFO_WIDTH = 'width';
const INFO_SHOW_ARROWS = 'show_arrows';
const INFO_SHOW_START_FINISH = 'show_start_finish';
const INFO_KEYS = {
    color: INFO_COLOR,
    width: INFO_WIDTH,
    showArrows: INFO_SHOW_ARROWS,
    showStartFinish: INFO_SHOW_START_FINISH,
};
const UNSET_INFO_COLOR = '#00000000';
const UNSET_INFO_WIDTH = '';

/** Track appearance: a field set in `.info` wins over the same GPX tag. */
export function getTrackAppearance(track) {
    const info = isUnsetAppearanceInfo(track?.info) ? null : track?.info;
    const gpx = track?.trackAppearance;

    return {
        color: valueIfSet(infoColorToString(info?.[INFO_COLOR]), UNSET_INFO_COLOR) ?? gpx?.color,
        width: valueIfSet(info?.[INFO_WIDTH], UNSET_INFO_WIDTH) ?? gpx?.width,
        showArrows: toBoolean(info?.[INFO_SHOW_ARROWS] ?? gpx?.showArrows),
        showStartFinish: toBoolean(info?.[INFO_SHOW_START_FINISH] ?? gpx?.showStartFinish),
    };
}

export function getAppearanceTrack(ctx, name) {
    const loaded = ctx.gpxFiles?.[name];
    if (loaded?.url) {
        return loaded;
    }

    return ctx.selectedGpxFile?.name === name ? ctx.selectedGpxFile : null;
}

export function getCloudTrackAppearance(ctx, name) {
    return getTrackAppearance(getAppearanceTrack(ctx, name) ?? { info: findInfoFile(ctx, name)?.details?.data });
}

export async function openTrackAppearance(ctx, track, toggleVisibility) {
    if (!isSameTrack(track, ctx.selectedGpxFile) || !isCloudTrack(ctx) || !ctx.gpxFiles?.[track.name]?.url) {
        await toggleVisibility(true, { showInfo: true, zoomToTrack: true });
    }
    ctx.setAppearanceEditor({ trackName: track.name });
}

export function getGpxTrackAppearance(track) {
    return getTrackAppearance({ trackAppearance: track?.trackAppearance });
}

/** Writes only the given appearance fields; a field given as undefined is removed. */
export function buildAppearanceInfo(info, cloudName, appearance) {
    const result = buildGpxTrackInfo(info, cloudName);
    if (isUnsetAppearanceInfo(info)) {
        Object.values(INFO_KEYS).forEach((key) => delete result[key]);
    }
    Object.entries(appearance).forEach(([field, value]) =>
        setInfoValue(result, INFO_KEYS[field], INFO_KEYS[field] === INFO_COLOR ? value?.toUpperCase() : value)
    );

    return result;
}

/** Appearance with the values the map uses when a field is not set. */
export function getEffectiveTrackAppearance(appearance) {
    return {
        ...appearance,
        width: appearance.width ?? TRACK_WIDTH_MEDIUM,
        showArrows: !!appearance.showArrows,
        showStartFinish: appearance.showStartFinish !== false,
    };
}

export async function loadInfoData(cloudName) {
    const { infoUrl } = preparedGpxFile({ file: { type: GPX_FILE_TYPE, name: cloudName } });
    const data = await Utils.getFileData({ url: infoUrl });
    try {
        return data ? JSON.parse(data) : null;
    } catch {
        return null;
    }
}

export function setTrackAppearancePreview(ctx, trackName, appearance) {
    ctx.mutateGpxFiles((files) => {
        const file = files[trackName];
        if (file && (file.appearancePreview ?? null) !== appearance) {
            file.appearancePreview = appearance;
            file.redrawAppearance = true;
        }
    });
}

export function isCustomTrackWidth(width) {
    return width != null && ![TRACK_WIDTH_THIN, TRACK_WIDTH_MEDIUM, TRACK_WIDTH_BOLD].includes(width);
}

/** Strip `points` arrays from groups and their `ext` (they are large and not needed in `.info`). */
export function sanitizePointsGroups(pointsGroups = {}) {
    const result = {};
    for (const [name, group] of Object.entries(pointsGroups)) {
        const { points: _pts, ext: _ext, ...rest } = group || {};
        result[name] = rest;
    }
    return result;
}

function buildGpxTrackInfo(gpxFileInfo, cloudName) {
    return {
        type: GPX_FILE_TYPE,
        subtype: GPX_FILE_TYPE.toLowerCase(),
        ...gpxFileInfo,
        file: TRACKS_PREFIX + cloudName,
    };
}

/** Build the canonical `.info` payload for a track (pointsGroups + future fields). */
export function buildInfoPayload(gpxFile, cloudName = gpxFile?.name) {
    const pointsGroups = getResolvedPointsGroups(gpxFile);
    const info = buildGpxTrackInfo(gpxFile?.info, cloudName);
    return {
        ...info,
        pointsGroups: isEmpty(pointsGroups) ? {} : sanitizePointsGroups(pointsGroups),
    };
}

export function findInfoFile(ctx, fileName) {
    return ctx.listFiles?.uniqueFiles?.find((f) => f?.name === fileName + INFO_FILE_EXT);
}

/**
 * Upload (create or update) a track's `.info` file on the server.
 *
 * @param {Object} ctx              App context (used to register newly created `.info` in `listFiles`)
 * @param {Object} gpxFile          Object with at least `name` and `info` (the payload to persist)
 * @param {string} fileName         Cloud path for the `.info` file similar to the .gpx file
 * @param {Object|null} infoFile    Existing file entry from `listFiles` (carries `updatetimems` for update)
 * @returns {Promise<boolean>}
 */
export async function createOrUpdateInfoFile(ctx, gpxFile, fileName, infoFile) {
    if (!gpxFile?.name) {
        return false;
    }
    const infoFileName = fileName + INFO_FILE_EXT;
    const convertedData = new TextEncoder().encode(JSON.stringify(gpxFile.info));
    const zipped = require('pako').gzip(convertedData, { to: 'Uint8Array' });
    const blob = new Blob([zipped.buffer], { type: 'application/json' });
    const body = new FormData();
    body.append('file', blob, infoFileName);

    const updatetime = infoFile?.updatetimems ?? null;
    const params = updatetime == null ? { name: infoFileName } : { name: infoFileName, updatetime };

    const res = await apiPost(`${process.env.REACT_APP_USER_API_SITE}/mapapi/update-info`, body, { params });

    if (res?.data?.updatetime) {
        if (infoFile) {
            infoFile.updatetimems = res.data.updatetime;
            infoFile.details = { ...infoFile.details, data: gpxFile.info };
        } else {
            ctx.listFiles?.uniqueFiles?.push({
                name: infoFileName,
                type: GPX_FILE_TYPE,
                updatetimems: res.data.updatetime,
                details: { data: gpxFile.info },
            });
        }
        return true;
    }
    return false;
}

/**
 * Sync the current track's `.info` to cloud after GPX upload.
 * Skips the request when nothing has changed (infoChanged flag).
 */
export async function syncCloudTrackInfo(ctx, cloudGpxName) {
    const selectedFile = ctx.selectedGpxFile;
    if (!selectedFile) return;

    const infoFile = findInfoFile(ctx, cloudGpxName);

    if (infoFile && !selectedFile.infoChanged) return;

    const payload = buildInfoPayload(selectedFile, cloudGpxName);

    if (!infoFile && isEmpty(payload.pointsGroups)) return;

    const success = await createOrUpdateInfoFile(
        ctx,
        { name: selectedFile?.name || cloudGpxName, info: payload },
        cloudGpxName,
        infoFile
    );
    if (success) {
        ctx.setSelectedGpxFile((prev) => ({ ...prev, infoChanged: false }));
    }
}

/**
 * Toggle `hidden` flag on waypoint groups and persist the change.
 * - Local track: sets `updateLayers` flag to rebuild map markers.
 * - Cloud track: debounces and uploads `.info` to the server.
 */
export function updateGroupsVisibility(ctx, groupNames, hidden, debouncerTimer) {
    ctx.setSelectedGpxFile((prevFile) => {
        const updatedPointsGroups = sanitizePointsGroups(getResolvedPointsGroups(prevFile) || {});

        (groupNames || Object.keys(updatedPointsGroups)).forEach((name) => {
            const group = updatedPointsGroups[name] || {};
            updatedPointsGroups[name] = { ...group, hidden };
        });

        const info = isCloudTrack(ctx) ? buildGpxTrackInfo(prevFile.info, prevFile.name) : prevFile.info;
        const updatedGpxFile = {
            ...prevFile,
            infoChanged: true,
            info: {
                ...info,
                pointsGroups: updatedPointsGroups,
            },
        };

        if (isLocalTrack(ctx)) {
            if (ctx.createTrack?.enable) {
                updatedGpxFile.updateLayers = true;
            }
            const idx = ctx.localTracks.findIndex((t) => t?.name === prevFile?.name);
            if (idx !== -1) {
                ctx.localTracks[idx].info = updatedGpxFile.info;
                saveTrackToLocalStorage({ ctx, track: ctx.localTracks[idx] });
            }
        }

        if (isCloudTrack(ctx)) {
            ctx.mutateGpxFiles((files) => {
                if (files[updatedGpxFile.name]) {
                    files[updatedGpxFile.name].info = updatedGpxFile.info;
                }
            });
            if (debouncerTimer.current) {
                clearTimeout(debouncerTimer.current);
            }
            debouncerTimer.current = setTimeout(async () => {
                debouncerTimer.current = null;
                const current = ctx.selectedGpxFileRef.current;
                const fileToSave = current?.name === updatedGpxFile.name ? current : updatedGpxFile;
                const infoFile = findInfoFile(ctx, fileToSave.name);
                const success = await createOrUpdateInfoFile(ctx, fileToSave, fileToSave.name, infoFile);
                if (success) {
                    ctx.setSelectedGpxFile((cur) => ({ ...cur, cloudRedrawWpts: true, infoChanged: false }));
                } else {
                    ctx.setTrackErrorMsg({
                        title: 'Visibility error',
                        msg: 'Failed to save waypoint group visibility. Please try again.',
                    });
                }
            }, VISIBILITY_DEBOUNCE_MS);
        }

        return updatedGpxFile;
    });
}

function isUnsetAppearanceInfo(info) {
    return info?.[INFO_WIDTH] === UNSET_INFO_WIDTH && info?.[INFO_COLOR] === UNSET_INFO_COLOR;
}

function valueIfSet(value, unsetValue) {
    return value === unsetValue ? undefined : value;
}

function infoColorToString(color) {
    return typeof color === 'number' ? numberToColorString(color) : color;
}

function toBoolean(value) {
    return value == null ? undefined : value === true || value === 'true';
}

function setInfoValue(info, key, value) {
    if (value == null) {
        delete info[key];
    } else {
        info[key] = value;
    }
}
