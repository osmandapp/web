import { useCallback, useContext, useEffect, useState } from 'react';
import AppContext, {
    isCloudTrack,
    isShareTrack,
    OBJECT_TYPE_CLOUD_TRACK,
    OBJECT_TYPE_SHARE_FILE,
} from '../../context/AppContext';
import MapContext from '../../context/MapContext';
import { useMap } from 'react-leaflet';
import TrackLayerProvider, { isWptClick, redrawWptsOnLayer, WPT_SIMPLIFY_THRESHOLD } from '../util/TrackLayerProvider';
import TracksManager, {
    createTrackInfoUrl,
    fitBoundsOptions,
    getResolvedPointsGroups,
    getTracksArrBounds,
    isSameTrack,
} from '../../manager/track/TracksManager';
import { useMutator } from '../../util/Utils';
import { getShareKey, MENU_INFO_OPEN_SIZE } from '../../manager/GlobalManager';
import { passClickToNavigation } from '../../manager/NavigationManager';
import { clusterMarkers } from '../util/Clusterizer';
import { DEFAULT_ICON_SIZE } from '../markers/MarkerOptions';
import { processMarkers } from './FavoriteLayer';
import useZoomMoveMapHandlers from '../../util/hooks/map/useZoomMoveMapHandlers';
import { useSelectMarkerOnMap } from '../../util/hooks/map/useSelectMarkerOnMap';
import isEmpty from 'lodash-es/isEmpty';
import { SHARE_FILE_TYPE } from '../../menu/share/shareConstants';
import { addLayerToMap, applyZoomToFit } from '../util/MapManager';
import { TRACKS_KEY, useRecentDataSaver } from '../../util/hooks/menu/useRecentDataSaver';
import { useNavigate } from 'react-router-dom';
import { deferObjectOpening } from '../../util/hooks/useExitGuard';
import GeometryUtil from 'leaflet-geometryutil';
import L from 'leaflet';

function clickHandler({ ctx, file, navigate, recentSaver, map, e }) {
    const wptClick = isWptClick(e);
    if (!wptClick && ctx.createTrack?.enable) {
        return;
    }
    if (!wptClick && passClickToNavigation(e)) {
        return;
    }
    L.DomEvent.stopPropagation(e);
    const clickLatLng = wptClick ? null : (GeometryUtil.closest(map, e.propagatedFrom, e.latlng) ?? e.latlng);
    if (isSameTrack(file, ctx.selectedGpxFile)) {
        if (!wptClick) {
            ctx.setSelectedWpt(null);
            ctx.setSelectedGpxFile((o) => ({ ...o, clickLatLng }));
            if (!isShareTrack(ctx)) {
                showTrackMenu({ ctx, file, navigate });
            }
        }
        return;
    }
    if (deferObjectOpening(ctx, () => clickHandler({ ctx, file, navigate, recentSaver, map, e }))) {
        return;
    }
    ctx.setSelectedWpt(null);

    file.analysis = TracksManager.prepareAnalysis(file.analysis);
    file.mapObj = true;
    recentSaver(TRACKS_KEY, file);
    ctx.setSelectedGpxFile({ ...file, cloudRedrawWpts: true, clickLatLng });
    showTrackMenu({ ctx, file, navigate });
    ctx.setUpdateInfoBlock(true);
}

export function addTrackToMap({ ctx, mtx, file, map, fit = false, recentSaver, navigate } = {}) {
    const ID = 'add-cloud-track-to-map';
    let layer = TrackLayerProvider.createLayersByTrackData({ data: file, ctx, map });
    if (!layer) {
        return null;
    }
    layer.on('click', (e) => clickHandler({ ctx, file, recentSaver, navigate, map, e }));

    if (fit || file.zoomToTrack) {
        panToTrack({ map, layer, mtx });
        if (file.wpts?.length >= WPT_SIMPLIFY_THRESHOLD) {
            // Simplify and add layer immediately for tracks with many waypoints
            layer = simplifyTrackLayer({ layerGroup: layer, file, map, ctx });
        }
        addLayerToMap(map, layer, ID);
    } else {
        // case for Make track visible
        if (file.wpts?.length >= WPT_SIMPLIFY_THRESHOLD) {
            layer = simplifyTrackLayer({ layerGroup: layer, file, map, ctx });
        }
        addLayerToMap(map, layer, ID);
    }
    return layer;
}

export function simplifyTrackLayer({ layerGroup, file, map, ctx }) {
    return simplifyLayer({ layerGroup, wpts: file.wpts, map, ctx, data: file, useMapBounds: true });
}

function simplifyLayer({ layerGroup, wpts, map, ctx = null, data = null, useMapBounds = false }) {
    const zoom = map.getZoom();
    const center = map.getCenter();
    const mapBounds = map.getBounds();
    const { mainMarkers, secondaryMarkers } = clusterMarkers({
        places: wpts,
        zoom,
        latitude: center.lat,
        iconSize: DEFAULT_ICON_SIZE,
        isFavorites: true,
    });
    const otherLayers = [];
    const mainLayers = [];
    const secondaryLayers = [];
    let wptLayerGroup = [];
    if (ctx) {
        // parse wpts if layers already simplified
        TrackLayerProvider.parseWpt({ points: wpts, layers: wptLayerGroup, ctx, map, data });
    }
    if (wptLayerGroup.length > 0) {
        wptLayerGroup.forEach((layer) => {
            const markerLatLng = layer.getLatLng();
            if (useMapBounds && !mapBounds.contains(markerLatLng)) {
                return;
            }
            processMarkers({
                layer,
                markerLatLng,
                mainMarkers,
                secondaryMarkers,
                mainLayers,
                secondaryLayers,
            });
        });
    }
    layerGroup.eachLayer((layer) => {
        if (layer.options.wpt) {
            if (wptLayerGroup.length === 0) {
                const markerLatLng = layer.getLatLng();
                if (useMapBounds && !mapBounds.contains(markerLatLng)) {
                    return;
                }
                processMarkers({
                    layer,
                    markerLatLng,
                    mainMarkers,
                    secondaryMarkers,
                    mainLayers,
                    secondaryLayers,
                });
            } else {
                map.removeLayer(layer);
            }
        } else {
            otherLayers.push(layer);
        }
    });
    layerGroup.clearLayers();
    mainLayers.forEach((l) => layerGroup.addLayer(l));
    secondaryLayers.forEach((l) => layerGroup.addLayer(l));
    otherLayers.forEach((l) => layerGroup.addLayer(l));

    return layerGroup;
}

function removeLayerFromMap(file, map) {
    map.removeLayer(file.gpx);
    return null;
}

function panToTrack({ map, layer, mtx }) {
    const bounds = layer?.getBounds();
    applyZoomToFit({ map, mtx, bounds });
}

const CloudTrackLayer = () => {
    const ctx = useContext(AppContext);
    const mtx = useContext(MapContext);
    const ctxTrack = ctx.selectedGpxFile;

    const [allLayers, mutateAllLayers] = useMutator({});
    const [selectedPointMarker, setSelectedPointMarker] = useState(null);

    const map = useMap();

    const navigate = useNavigate();

    const [zoom, setZoom] = useState(map ? map.getZoom() : 0);
    const [prevZoom, setPrevZoom] = useState(null);
    const [move, setMove] = useState(false);
    const [shareTracksSimplifyCount, setShareTracksSimplifyCount] = useState(0);

    useZoomMoveMapHandlers(map, setZoom, setMove);

    const getRenderedTracksWptLayers = useCallback(() => {
        const layers = getRenderedTracks(ctx).flatMap((file) => file.gpx.getLayers?.() ?? []);
        return layers.length > 0 ? layers : null;
    }, [ctx.gpxFiles, ctx.shareWithMeFiles?.tracks, shareTracksSimplifyCount]);

    useSelectMarkerOnMap({
        ctx,
        getLayers: getRenderedTracksWptLayers,
        type: OBJECT_TYPE_CLOUD_TRACK,
        map,
        zoom,
        move,
    });

    const recentSaver = useRecentDataSaver();

    useEffect(() => {
        const needUpdate = move || zoom !== prevZoom;
        if (needUpdate) {
            if (simplifyFiles(ctx.gpxFiles)) {
                ctx.setGpxFiles({ ...ctx.gpxFiles });
            }
            if (simplifyFiles(ctx.shareWithMeFiles?.tracks)) {
                setShareTracksSimplifyCount((n) => n + 1);
            }
            setPrevZoom(zoom);
            setMove(false);
        }
    }, [zoom, move]);

    function simplifyFiles(files) {
        let simplified = false;
        Object.values(files ?? {}).forEach((file) => {
            if (isTrackRenderedOnMap(file)) {
                if (file.wpts.length >= WPT_SIMPLIFY_THRESHOLD) {
                    simplifyTrackLayer({ layerGroup: file.gpx, file, map, ctx });
                    file.gpx.off('click');
                    file.gpx.on('click', (e) => clickHandler({ ctx, file, navigate, recentSaver, map, e }));
                    addLayerToMap(map, file.gpx, 'add-cloud-track-to-map-zoom-move');
                    simplified = true;
                }
            }
        });

        return simplified;
    }

    function cleanupZombieLayers({ id, file }) {
        for (let x in allLayers) {
            if (x !== id && isSameTrack(allLayers[x], file)) {
                map.removeLayer(allLayers[x].layer);
                mutateAllLayers((o) => delete o[x]);
            }
        }
    }

    function registerCleanupFileLayer(file) {
        const layer = file.gpx;
        const id = file.gpx._leaflet_id;
        cleanupZombieLayers({ id, file });
        mutateAllLayers((o) => (o[id] = { name: file.name, sharedWithMe: file.sharedWithMe, layer }));
    }

    function unregisterCleanupFileLayer(file) {
        const id = file.gpx._leaflet_id;
        cleanupZombieLayers({ id, file });
        mutateAllLayers((o) => delete o[id]);
    }

    // update all click handlers with fresh context
    useEffect(() => {
        getRenderedTracks(ctx).forEach((file) => {
            if (map.hasLayer(file.gpx)) {
                file.gpx.off('click');
                file.gpx.on('click', (e) => clickHandler({ ctx, file, navigate, recentSaver, map, e }));
            }
        });
    }, [ctx.selectedGpxFile?.name, ctx.selectedGpxFile?.sharedWithMe, ctx.infoBlockWidth, ctx.createTrack?.enable]);

    // control zoom-fit for cloud tracks
    useEffect(() => {
        if (ctxTrack?.gpx && (isCloudTrack(ctx) || isShareTrack(ctx))) {
            if (ctxTrack.zoom) {
                panToTrack({ map, layer: ctxTrack.gpx, mtx });
                ctx.setSelectedGpxFile((o) => ({ ...o, zoom: false }));
            } else if (ctxTrack.cloudRedrawWpts) {
                // skip processing if layer is removed
                if (ctxTrack.gpx && map.hasLayer(ctxTrack.gpx)) {
                    const pg = getResolvedPointsGroups(ctxTrack);
                    redrawWptsOnLayer({ layer: ctxTrack.gpx, pointsGroups: pg });
                    ctx.setSelectedGpxFile((o) => ({ ...o, cloudRedrawWpts: false }));
                }
            } else if (ctxTrack.showPoint) {
                TracksManager.showSelectedPointOnMap(ctxTrack, map, selectedPointMarker, setSelectedPointMarker);
                ctx.setSelectedGpxFile((o) => ({ ...o, showPoint: false }));
            }
        }
    }, [ctxTrack]);

    // after Edit, reload Cloud Tracks, whose Layers were killed by UpdateLayers()
    useEffect(() => {
        if (ctx.createTrack?.enable === false) {
            let restored = 0;
            const newGpxFiles = { ...ctx.gpxFiles } ?? {};
            for (const l in newGpxFiles) {
                if (newGpxFiles[l].gpx && map.hasLayer(newGpxFiles[l].gpx) === false) {
                    restored++;
                    newGpxFiles[l].gpx = addTrackToMap({
                        ctx,
                        mtx,
                        file: newGpxFiles[l],
                        map,
                        fit: false,
                        recentSaver,
                    });
                    registerCleanupFileLayer(newGpxFiles[l]);

                    // update setSelectedGpxFile cloud layer
                    if (isSameTrack(newGpxFiles[l], ctxTrack)) {
                        ctx.setSelectedGpxFile((o) => ({ ...o, gpx: newGpxFiles[l].gpx }));
                    }
                }
            }
            if (restored > 0) {
                ctx.setGpxFiles(newGpxFiles); // finally
            }
        }
    }, [ctx.createTrack?.enable]); // think about dep on ctx.gpxFiles

    // add or remove cloud tracks to/from map
    const processFiles = (files, updateCtxFiles) => {
        let processed = 0;
        const newFiles = { ...files };

        Object.values(newFiles).forEach((file) => {
            // appearance is applied when the layer is built, so a changed one needs a new layer
            if (file.gpx && file.redrawAppearance) {
                file.redrawAppearance = false;
                unregisterCleanupFileLayer(file);
                file.gpx = removeLayerFromMap(file, map);
            }
            if (file.url && !file.gpx && (file.showOnMap || file.zoomToTrack)) {
                processed++;
                file.gpx = addTrackToMap({ ctx, mtx, file, map, recentSaver, navigate });
                if (!file.gpx) return;
                if (isSameTrack(file, ctxTrack)) {
                    ctx.setSelectedGpxFile((o) => ({ ...o, gpx: file.gpx, cloudRedrawWpts: true }));
                }
                registerCleanupFileLayer(file);
            } else if (file.url && file.zoomToTrack && file.gpx) {
                panToTrack({ map, layer: file.gpx, mtx });
                file.zoomToTrack = false;
            } else if (!file.url && file.gpx) {
                processed++;
                unregisterCleanupFileLayer(file);
                file.gpx = removeLayerFromMap(file, map);
                file.showOnMap = false;
            } else if (file.delete) {
                processed++;
                delete newFiles[file.name];
            }
        });

        if (processed > 0) {
            updateCtxFiles(newFiles);
        }
    };

    // process own cloud tracks
    useEffect(() => {
        if (ctx.gpxFiles) {
            processFiles(ctx.gpxFiles, ctx.setGpxFiles);
        }
    }, [ctx.gpxFiles]);

    // process shared with me cloud tracks
    useEffect(() => {
        if (ctx.shareWithMeFiles?.tracks) {
            processFiles(ctx.shareWithMeFiles.tracks, (updatedTracks) => {
                ctx.setShareWithMeFiles({
                    ...ctx.shareWithMeFiles,
                    tracks: updatedTracks,
                });
            });
        }
    }, [ctx.shareWithMeFiles?.tracks]);

    useEffect(() => {
        if (ctx.fitBoundsShareTracks?.type === SHARE_FILE_TYPE && !isEmpty(ctx.shareWithMeFiles?.tracks)) {
            const bounds = getTracksArrBounds(Object.values(ctx.shareWithMeFiles.tracks));
            if (bounds.length > 0) {
                map.fitBounds(bounds, fitBoundsOptions(mtx));
            }
            ctx.setFitBoundsShareTracks(null);
        }
    }, [ctx.fitBoundsShareTracks]);
};

function isTrackRenderedOnMap(file) {
    return !!(file?.url && file.gpx);
}

function showTrackMenu({ ctx, file, navigate }) {
    ctx.setCurrentObjectType(file.sharedWithMe ? OBJECT_TYPE_SHARE_FILE : OBJECT_TYPE_CLOUD_TRACK);
    navigate(
        {
            pathname: createTrackInfoUrl(file.name, getShareKey(file)),
            hash: window.location.hash,
        },
        { replace: true }
    );
    ctx.setInfoBlockWidth(MENU_INFO_OPEN_SIZE + 'px');
}

function getRenderedTracks(ctx) {
    return [...Object.values(ctx.gpxFiles ?? {}), ...Object.values(ctx.shareWithMeFiles?.tracks ?? {})].filter(
        isTrackRenderedOnMap
    );
}

export default CloudTrackLayer;
