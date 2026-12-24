import { useContext, useEffect, useRef } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import isEqual from 'lodash-es/isEqual';
import 'maplibre-gl/dist/maplibre-gl.css';
import '@maplibre/maplibre-gl-leaflet';
import AppContext, { OBJECT_TYPE_POI, updateConfigureMapCache } from '../../context/AppContext';
import MapContext from '../../context/MapContext';
import MvtContext from '../../context/MvtContext';
import LoginContext from '../../context/LoginContext';
import { osmandTileURL } from '../baseTileURL';
import {
    isOsmAndTileURL,
    isWebGLAvailable,
    MVT_CONTOURS_SOURCE,
    MVT_OSMAND_CONTOURS_FEET_URL,
    MVT_OSMAND_CONTOURS_URL,
} from './MvtLayerConfig';
import { isSmallLengthUnitFeet } from '../../menu/settings/units/UnitsConverter';
import { MENU_INFO_OPEN_SIZE, POI_LAYER_ID } from '../../manager/GlobalManager';
import { isTravelSearchOn } from './TravelLayer';
import { isTrackEditorPicksPoint } from './LocalClientTrackLayer';
import { createMvtObject, pickClickableFeatures } from '../util/MvtObjectSelection';
import {
    getMvtDataTileUrl,
    getMvtTileStats,
    getMvtTilesPendingPercent,
    getMvtTileZoom,
    hasMvtTiles,
    setMapContourVisibility,
    setMapSourceTiles,
    setMapStyleDetailShift,
    setStyleContourVisibility,
    watchMvtZoom,
} from '../util/MvtMapUtils';
import { setMapHybridVisibility, setStyleHybridVisibility, useHybridUnderlayUrl } from './MvtHybridDemo';
import { ensureLeafletPane } from '../util/LayerUtils';
import { deferObjectOpening } from '../../util/hooks/useExitGuard';

const SHOW_TILE_BOUNDARIES = true;
const TILE_SOURCES_KEY = '__osmandMvtTileSources';
const POINTER_CURSOR = 'pointer';
const CONTEXT_MENU_SELECTOR = '#se-context-menu';
// as in Android MapSelectionHelper (20 px on touch screens)
const CLICK_TOLERANCE_PX = 5;

function getPublicAssetPath(path) {
    const publicUrl = (process.env.PUBLIC_URL || '').replace(/\/$/, '');
    return `${publicUrl}${path}`;
}

function getPublicAssetUrl(path) {
    return new URL(getPublicAssetPath(path), window.location.origin).toString();
}

function createStyle(baseStyle, tileUrl, options = {}) {
    const style = structuredClone(baseStyle);
    style.sources = {
        ...style.sources,
        osm: {
            ...style.sources.osm,
            tiles: [tileUrl],
        },
    };
    if (style.sources[MVT_CONTOURS_SOURCE]) {
        style.sources[MVT_CONTOURS_SOURCE] = {
            ...style.sources[MVT_CONTOURS_SOURCE],
            tiles: [options.contourLinesFeet ? MVT_OSMAND_CONTOURS_FEET_URL : MVT_OSMAND_CONTOURS_URL],
        };
    }
    style.sprite = getPublicAssetUrl('/mvt/sprites/sprite');
    style.glyphs = getPublicAssetPath('/mvt/fonts/{fontstack}/{range}.pbf');
    if (options.hideHybridLayers) {
        setStyleHybridVisibility(style, 'none');
    }
    if (options.showContourLines) {
        setStyleContourVisibility(style, 'visible');
    }

    return style;
}

function getMvtSources(config, contourLinesFeet) {
    const sources = createStyle(config.style, config.tileUrl, { contourLinesFeet }).sources || {};
    return Object.entries(sources).flatMap(([id, source]) =>
        source?.type === 'vector' && source.tiles?.length
            ? [
                  {
                      id,
                      url: source.tiles[0],
                      minzoom: source.minzoom ?? 0,
                      maxzoom: source.maxzoom ?? 22,
                      scheme: source.scheme,
                  },
              ]
            : []
    );
}

function getTileCoord({ lat, lng }, source, zoom) {
    const z = getMvtTileZoom(source, zoom);
    const n = 2 ** z;
    const sin = Math.sin((Math.max(-85.05112878, Math.min(85.05112878, lat)) * Math.PI) / 180);
    const x = Math.floor((((L.Util.wrapNum(lng, [-180, 180], true) + 180) / 360) * n) % n);
    const y = Math.max(0, Math.min(n - 1, Math.floor((0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * n)));

    return { z, x, y: source.scheme === 'tms' ? n - y - 1 : y };
}

export function getMvtTileDownloads(map, latlng) {
    if (!map || !latlng) {
        return [];
    }

    return (map?.[TILE_SOURCES_KEY] || []).flatMap((source) => {
        const zoom = source.getZoom?.() ?? map.getZoom();
        if (!source.isUsed() || !hasMvtTiles(source, zoom)) {
            return [];
        }
        const { z, x, y } = getTileCoord(latlng, source, zoom);
        const url = source.url.replace('{z}', z).replace('{x}', x).replace('{y}', y);

        return [
            {
                url: source.dataZoom ? getMvtDataTileUrl(url, source.dataZoom.overrides) : url,
                name: `${source.layerKey}-${source.id}-${z}-${x}-${y}.mvt`,
            },
        ];
    });
}

function resetPointerCursor(container) {
    if (container.style.cursor === POINTER_CURSOR) {
        container.style.cursor = '';
    }
}

export default function MvtLayer({ config }) {
    const map = useMap();
    const ctx = useContext(AppContext);
    const mtx = useContext(MapContext);
    const vtx = useContext(MvtContext);
    const ltx = useContext(LoginContext);
    const hybridUnderlayUrl = useHybridUnderlayUrl();
    const hybridUnderlayUrlRef = useRef(hybridUnderlayUrl);
    const maplibreMapRef = useRef(null);
    const isOsmAnd = isOsmAndTileURL(mtx.tileURL);
    const dataZoomShiftOverrides = ctx.develFeatures ? vtx.mvtTweaks.dataZoomShiftOverrides : undefined;
    const showContourLines = ctx.configureMapState.showContourLines && ltx.hasMapsPlus();
    const contourLinesFeet = isSmallLengthUnitFeet(ctx);

    hybridUnderlayUrlRef.current = hybridUnderlayUrl;

    useEffect(() => {
        const { style, tileUrl, isActive, clickable, errorLabel, pane: paneName, paneZIndex } = config;

        if (!isActive(mtx.tileURL)) {
            return undefined;
        }

        let progressTimer = null;
        let loadingStartedAt = 0;
        let lastZoom = Math.floor(map.getZoom());
        let lastBounds = map.getBounds();
        const handleMoveEnd = () => {
            const zoom = Math.floor(map.getZoom());
            const bounds = map.getBounds();
            if (zoom !== lastZoom || !bounds.overlaps(lastBounds)) {
                loadingStartedAt = performance.now();
            }
            lastZoom = zoom;
            lastBounds = bounds;
        };
        const setTilesLoading = (loading) => {
            window.seIsTilesLoaded = !loading;
            if (loading && progressTimer === null) {
                loadingStartedAt = performance.now();
                vtx.setMvtTilesPendingPercent(0);
                progressTimer = setInterval(updateTileProgress, 1000);
            } else if (!loading && progressTimer !== null) {
                clearInterval(progressTimer);
                progressTimer = null;
                vtx.setMvtTilesPendingPercent(null);
            }
        };
        window.seIsTilesLoaded = false;

        const fallbackToRaster = (error) => {
            setTilesLoading(false);
            console.warn(errorLabel, error);
            mtx.setTileURL(osmandTileURL);
            const configureMap = {
                ...ctx.configureMapState,
                mapStyle: { tileURL: osmandTileURL },
            };
            updateConfigureMapCache(configureMap);
            ctx.setConfigureMapState(configureMap);
        };

        if (!isWebGLAvailable()) {
            return fallbackToRaster('WebGL is not available');
        }

        if (paneName) {
            ensureLeafletPane(map, paneName, paneZIndex);
        }

        const dataZoom = isOsmAnd ? { overrides: dataZoomShiftOverrides } : null;
        const glLayer = L.maplibreGL({
            style: createStyle(style, tileUrl, {
                hideHybridLayers: Boolean(hybridUnderlayUrlRef.current),
                showContourLines,
                contourLinesFeet,
            }),
            interactive: false,
            ...(dataZoom && {
                // Apply MVT_DATA_ZOOM_SHIFT to OsmAnd map tiles, excluding contour tiles.
                transformRequest: (url, type) =>
                    type === 'Tile' ? { url: getMvtDataTileUrl(url, dataZoom.overrides) } : undefined,
            }),
            // Split overzoomed tiles to keep repeated contour ticks below MapLibre's 32768-symbol limit.
            experimentalZoomLevelsToOverscale: 4,
            ...(paneName ? { pane: paneName } : {}),
        });
        try {
            glLayer.addTo(map);
        } catch (error) {
            // Leaflet registers the layer before MapLibre initializes its WebGL context.
            if (!glLayer.getMaplibreMap()) {
                glLayer.onRemove = () => glLayer.getContainer()?.remove();
            }
            map.removeLayer(glLayer);
            return fallbackToRaster(error);
        }

        const maplibreMap = glLayer.getMaplibreMap();
        setTilesLoading(true);
        maplibreMapRef.current = maplibreMap;
        maplibreMap.showTileBoundaries = SHOW_TILE_BOUNDARIES && ctx.develFeatures === true;

        const sourceOwner = Symbol(config.tileUrl);
        const sources = getMvtSources(config, contourLinesFeet).map((source) => ({
            ...source,
            sourceOwner,
            layerKey: mtx.tileURL?.key,
            getZoom: () => maplibreMap.getZoom(),
            dataZoom,
            isUsed: () => maplibreMap.style?.tileManagers?.[source.id]?.used,
        }));
        map[TILE_SOURCES_KEY] = [...(map[TILE_SOURCES_KEY] || []), ...sources];
        const collectTileStats = ctx.develFeatures && isOsmAnd;
        const stopZoomStats = collectTileStats ? watchMvtZoom(map, sources, vtx.setMvtTileStats) : null;
        const tileStatsCache = collectTileStats ? new WeakMap() : null;

        const handleLoading = () => {
            setTilesLoading(true);
            if (collectTileStats) {
                vtx.setMvtTileStats((stats) =>
                    stats?.count == null && stats?.bytes == null
                        ? stats
                        : { ...stats, bytes: null, features: null, vertices: null, count: null }
                );
            }
        };

        const handleIdle = () => {
            // the first idle comes before the tiles of the view are loaded
            if (maplibreMap.loaded() && maplibreMap.areTilesLoaded()) {
                setTilesLoading(false);
                if (collectTileStats) {
                    const nextStats = getMvtTileStats(maplibreMap, map, tileStatsCache);
                    vtx.setMvtTileStats((stats) => (isEqual(stats, nextStats) ? stats : nextStats));
                }
            }
        };

        function updateTileProgress() {
            if (progressTimer === null) {
                return;
            }
            const remainingPercent = getMvtTilesPendingPercent(maplibreMap);
            if (!remainingPercent) {
                vtx.setMvtTilesPendingPercent(0);
                return;
            }
            const elapsedSeconds = Math.floor((performance.now() - loadingStartedAt) / 1000);
            vtx.setMvtTilesPendingPercent(Math.max(100 / 60, remainingPercent - (elapsedSeconds * 100) / 60));
        }

        const handleError = (event) => {
            console.warn(errorLabel, event?.error ?? event);
        };

        const getClickableFeatures = (mouseEvent) => {
            const canvas = glLayer.getCanvas();
            const rect = canvas.getBoundingClientRect();
            const x = mouseEvent.clientX - rect.left;
            const y = mouseEvent.clientY - rect.top;
            const box = [
                [x - CLICK_TOLERANCE_PX, y - CLICK_TOLERANCE_PX],
                [x + CLICK_TOLERANCE_PX, y + CLICK_TOLERANCE_PX],
            ];
            try {
                return pickClickableFeatures(maplibreMap.queryRenderedFeatures(box));
            } catch (error) {
                return [];
            }
        };

        const isMapClickTaken = ({ target }) =>
            isTravelSearchOn(map) || isTrackEditorPicksPoint(map) || target.closest(CONTEXT_MENU_SELECTOR);

        // DOM listener runs after Leaflet map handlers; its inline pointer wins over the crosshair cursor classes
        const handleMouseMove = (mouseEvent) => {
            const container = map.getContainer();
            if (!isMapClickTaken(mouseEvent) && getClickableFeatures(mouseEvent).length > 0) {
                container.style.cursor = POINTER_CURSOR;
            } else {
                resetPointerCursor(container);
            }
        };

        const handleMapClick = (event) => {
            if (isMapClickTaken(event.originalEvent)) {
                return;
            }
            const features = getClickableFeatures(event.originalEvent);
            if (features.length === 0) {
                return;
            }
            if (deferObjectOpening(ctx, () => handleMapClick(event))) {
                return;
            }
            const clickLatlng = event.latlng.wrap();
            // all objects under the click, the menu shows them one by one
            const objects = features.map((feature) => createMvtObject(feature, clickLatlng));
            const obj = { ...objects[0], mvtPreviews: objects };
            ctx.setCurrentObjectType(OBJECT_TYPE_POI);
            ctx.setInfoBlockWidth(MENU_INFO_OPEN_SIZE + 'px');
            // as after a marker hover: keeps GlobalFrame from opening the POI by its url
            ctx.setSelectedWptId({ id: obj.mvt.osmId, show: false, type: POI_LAYER_ID });
            // no selectedWpt.id: SearchLayer (useSelectMarkerOnMap) would draw a selected pin for it
            ctx.setSelectedWpt(obj);
        };

        if (clickable) {
            map.on('click', handleMapClick);
            L.DomEvent.on(map.getContainer(), 'mousemove', handleMouseMove);
        }
        maplibreMap.on('dataloading', handleLoading);
        maplibreMap.on('render', updateTileProgress);
        map.on('moveend', handleMoveEnd);
        maplibreMap.on('idle', handleIdle);
        maplibreMap.on('error', handleError);

        return () => {
            setTilesLoading(false);
            if (clickable) {
                map.off('click', handleMapClick);
                L.DomEvent.off(map.getContainer(), 'mousemove', handleMouseMove);
                resetPointerCursor(map.getContainer());
            }
            maplibreMap.off('dataloading', handleLoading);
            maplibreMap.off('render', updateTileProgress);
            map.off('moveend', handleMoveEnd);
            maplibreMap.off('idle', handleIdle);
            maplibreMap.off('error', handleError);
            stopZoomStats?.();
            if (collectTileStats) {
                vtx.setMvtTileStats(null);
                vtx.setMvtStyleUpdating(false);
            }
            map[TILE_SOURCES_KEY] = (map[TILE_SOURCES_KEY] || []).filter(
                (source) => source.sourceOwner !== sourceOwner
            );
            maplibreMapRef.current = null;
            map.removeLayer(glLayer);
        };
    }, [map, mtx.tileURL, config, ctx.develFeatures]);

    useEffect(() => {
        const maplibreMap = maplibreMapRef.current;
        if (!maplibreMap || !config.isActive(mtx.tileURL) || !isOsmAnd) {
            return undefined;
        }
        const applySourceTiles = () => {
            const sources = (map[TILE_SOURCES_KEY] || []).filter((source) => source.layerKey === mtx.tileURL.key);
            const dataZoom = sources[0]?.dataZoom;
            const reload = dataZoom && dataZoom.overrides !== dataZoomShiftOverrides;
            if (reload) {
                dataZoom.overrides = dataZoomShiftOverrides;
            }
            setMapSourceTiles(maplibreMap, sources, getMvtSources(config, contourLinesFeet), reload);
        };
        if (maplibreMap.isStyleLoaded()) {
            applySourceTiles();
        } else {
            maplibreMap.once('idle', applySourceTiles);
        }

        return () => maplibreMap.off('idle', applySourceTiles);
    }, [config, mtx.tileURL, isOsmAnd, dataZoomShiftOverrides, contourLinesFeet]);

    useEffect(() => {
        const maplibreMap = maplibreMapRef.current;
        if (!maplibreMap || !config.isActive(mtx.tileURL)) {
            return undefined;
        }

        const finishStyle = () => vtx.setMvtStyleUpdating(false);
        const applyStyle = () => {
            setMapHybridVisibility(maplibreMap, config.style, Boolean(hybridUnderlayUrl));
            setMapContourVisibility(maplibreMap, config.style, showContourLines);
            setMapStyleDetailShift(
                maplibreMap,
                config.style,
                ctx.develFeatures && isOsmAnd ? vtx.mvtTweaks.styleDetailShift : 0,
                vtx.mvtTweaks.minZoomIdFilter
            );
            maplibreMap.once('idle', finishStyle);
        };

        if (maplibreMap.isStyleLoaded()) {
            applyStyle();
        } else {
            maplibreMap.once('idle', applyStyle);
        }

        return () => {
            maplibreMap.off('idle', applyStyle);
            maplibreMap.off('idle', finishStyle);
        };
    }, [
        config,
        mtx.tileURL,
        hybridUnderlayUrl,
        showContourLines,
        isOsmAnd,
        ctx.develFeatures,
        vtx.mvtTweaks.styleDetailShift,
        vtx.mvtTweaks.minZoomIdFilter,
    ]);

    return null;
}
