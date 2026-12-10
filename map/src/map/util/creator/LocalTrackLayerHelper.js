import EditableMarker from './EditableMarker';
import MarkerOptions from '../../markers/MarkerOptions';
import L from 'leaflet';
import TrackLayerProvider, {
    POINTS_SIMPLIFY_THRESHOLD,
    POINTS_SIMPLIFY_ZOOM_THRESHOLD,
    redrawWptsOnLayer,
    TEMP_LINE_STYLE,
    WPT_SIMPLIFY_THRESHOLD,
} from '../TrackLayerProvider';
import isEmpty from 'lodash-es/isEmpty';
import TracksManager, { getResolvedPointsGroups, isWptGroupShown } from '../../../manager/track/TracksManager';
import EditablePolyline from './EditablePolyline';
import { LOCAL_TRACKS_LAYERS_ID } from '../../layers/LocalClientTrackLayer';
import { addLayerToMap } from '../MapManager';
import { isPointsHaveSameGeo } from '../../../context/TracksRoutingCache';

export function createFirstLayers(setRegisteredLayers) {
    const layers = new L.FeatureGroup();
    addRegisteredLayers(layers, setRegisteredLayers);

    return layers;
}

export function addRegisteredLayers(layer, setRegisteredLayers) {
    if (layer) {
        const id = layer._leaflet_id || 'unknown';
        setRegisteredLayers((prev) => {
            const layers = { ...prev };
            layers[id] = layer;
            return layers;
        });
    }
}

export function clearAllRegisteredLayers(map, setRegisteredLayers) {
    setRegisteredLayers((prev) => {
        const next = { ...prev };
        for (let id in prev) {
            const layer = prev[id];
            if (map.hasLayer(layer)) {
                map.removeLayer(layer);
            }
            delete next[id];
        }
        return next;
    });
}

export function deleteOldLayers(layers, map) {
    if (layers) {
        map.removeLayer(layers);
    }
}

export function updateLayers({ map, ctx, localLayers, ctxTrack, points, wpts, trackLayers }) {
    if (trackLayers) {
        let layers = [];

        // create new layers
        const trackPointsGroups = getResolvedPointsGroups(ctxTrack);
        if (wpts?.length > 0) {
            TrackLayerProvider.parseWpt({
                points: wpts,
                layers,
                map,
                ctx,
                simplify: wpts?.length >= WPT_SIMPLIFY_THRESHOLD,
                pointsGroups: trackPointsGroups,
            });
        }
        layers = createEditableLayers(map, ctx, ctxTrack, layers);

        // remove old layers from map
        map.eachLayer((layer) => {
            // cleanup old layers
            if (layer.options?.type === LOCAL_TRACKS_LAYERS_ID) {
                map.removeLayer(layer);
            }
            const innerLayers = layer._layers;
            // cleanup empty layers
            if (innerLayers !== undefined && isEmpty(innerLayers)) {
                map.removeLayer(layer);
            }
        });
        trackLayers.eachLayer((layer) => {
            trackLayers.removeLayer(layer); // cleanup sub-layers
        });
        trackLayers.options.drawnPoints = null;

        // add new layers to map
        redrawTrackPoints({ map, ctx, points: points ?? [], trackLayers });
        layers.forEach((layer) => {
            layer.options.type = LOCAL_TRACKS_LAYERS_ID;
            trackLayers.addLayer(layer);
        });
        trackLayers.options.type = LOCAL_TRACKS_LAYERS_ID;
        addLayerToMap(map, trackLayers, 'update-local-track-layers');
        redrawWptsOnLayer({ layer: trackLayers, pointsGroups: trackPointsGroups });

        // add active tracks to map for visibility during editing
        if (!isEmpty(localLayers)) {
            for (let l in localLayers) {
                if (localLayers[l].active && ctxTrack.name !== l) {
                    let layer = localLayers[l].layer;
                    layer.options = { ...layer.options, type: LOCAL_TRACKS_LAYERS_ID };
                    map.addLayer(layer);
                }
            }
        }

        return trackLayers;
    }
}

export function redrawTrackPoints({ map, ctx, points, trackLayers }) {
    const { drawnPoints } = trackLayers.options;
    trackLayers.options.drawnPoints = points;
    if (drawnPoints === points || hasSameDrawing(drawnPoints, points)) {
        return;
    }
    const drawnLines = new Map();
    const drawnMarkers = new Map();
    trackLayers.eachLayer((layer) => {
        if (layer.options.lineKey) {
            drawnLines.set(layer.options.lineKey, layer);
        } else if (layer.options.isRoutePoint) {
            drawnMarkers.set(layer.options.pointId, layer);
        }
    });

    const lineKeys = new Set();
    const lines = [];
    TrackLayerProvider.getTrackLines(points).forEach((line) => {
        if (line.vertices.length === 0) {
            return;
        }
        line.key = getLineKey(line, lineKeys);
        line.color = line.waiting ? TEMP_LINE_STYLE.color : TrackLayerProvider.getLineColor(ctx, line.colorPoint);
        lineKeys.add(line.key);
        lines.push(line);
    });
    redrawByKey({
        trackLayers,
        drawn: drawnLines,
        items: lines,
        keyOf: ({ key }) => key,
        isDrawn: isDrawnLine,
        create: (line) => createEditableLine({ map, ctx, line }),
    });
    redrawPointMarkers({ map, ctx, points, trackLayers, drawn: drawnMarkers });
}

export function redrawPointMarkers({ map, ctx, points, trackLayers, drawn = getDrawnMarkers(trackLayers) }) {
    const dragged = new Set();
    drawn.forEach((marker, pointId) => {
        if (!TracksManager.isEqualPoints(marker.getLatLng(), marker.options.pointLatLng)) {
            dragged.add(pointId);
        }
    });
    redrawByKey({
        trackLayers,
        drawn,
        items: getPointsWithMarkers(map, points, dragged),
        keyOf: ({ id }) => id,
        isDrawn: (marker, point) => TracksManager.isEqualPoints(marker.options.pointLatLng, point),
        create: (point) => createEditableMarker({ ctx, point }),
    });
    numberPointMarkers({ map, ctx, points, trackLayers });
}

// PROTOTYPE #3480: point numbers on the map when zoomed in, in the colour of the leg that ends in the point
// (same numbers and colours as the Route tab list)
const POINT_NUMBERS_ZOOM = 13;
const POINT_NUMBERS_MAX_POINTS = 300; // planned routes; on recorded tracks (thousands of points) numbers are noise

function numberPointMarkers({ map, ctx, points, trackLayers }) {
    const showNumbers = map.getZoom() >= POINT_NUMBERS_ZOOM && points.length <= POINT_NUMBERS_MAX_POINTS;
    const indexById = new Map(points.map((p, i) => [p.id, i]));
    // number inside the segment, as in the Route tab (iOS indexInSegment)
    const numbers = [];
    let n = 0;
    points.forEach((p, i) => {
        n = i > 0 && points[i - 1].profile === TracksManager.PROFILE_GAP ? 1 : n + 1;
        numbers.push(n);
    });
    trackLayers.eachLayer((layer) => {
        if (!layer.options.isRoutePoint) {
            return;
        }
        const index = indexById.get(layer.options.pointId);
        if (index === undefined) {
            return;
        }
        const colorPoint =
            index > 0 && points[index - 1].profile !== TracksManager.PROFILE_GAP ? points[index - 1] : points[index];
        let color = '#1976d2';
        try {
            color = TrackLayerProvider.getLineColor(ctx, colorPoint) ?? color;
        } catch (e) {
            // keep the default colour
        }
        const key = showNumbers ? `${numbers[index]}:${color}` : 'plain';
        if (layer.options.numberKey === key) {
            return;
        }
        layer.options.numberKey = key;
        layer.setIcon(
            showNumbers
                ? L.divIcon({
                      className: '',
                      html:
                          `<div style="width:20px;height:20px;border-radius:10px;background:${color};color:#fff;` +
                          'border:2px solid #fff;box-sizing:border-box;box-shadow:0 1px 3px rgba(0,0,0,.35);' +
                          'font:500 10px/16px Roboto,sans-serif;text-align:center">' +
                          `${numbers[index]}</div>`,
                      iconSize: [20, 20],
                      iconAnchor: [10, 10],
                  })
                : MarkerOptions.options.route
        );
    });
}

function getDrawnMarkers(trackLayers) {
    const drawnMarkers = new Map();
    trackLayers.eachLayer((layer) => {
        if (layer.options.isRoutePoint) {
            drawnMarkers.set(layer.options.pointId, layer);
        }
    });

    return drawnMarkers;
}

function hasSameDrawing(drawnPoints, points) {
    return (
        isPointsHaveSameGeo(drawnPoints, points) &&
        points.every(({ id, profile, geoProfile }, i) => {
            const drawn = drawnPoints[i];

            return drawn.id === id && drawn.profile === profile && drawn.geoProfile === geoProfile;
        })
    );
}

function redrawByKey({ trackLayers, drawn, items, keyOf, isDrawn, create }) {
    const keys = new Set();
    items.forEach((item) => {
        const key = keyOf(item);
        keys.add(key);
        const layer = drawn.get(key);
        if (layer && isDrawn(layer, item)) {
            return;
        }
        if (layer) {
            trackLayers.removeLayer(layer);
        }
        trackLayers.addLayer(create(item));
    });
    drawn.forEach((layer, key) => {
        if (!keys.has(key)) {
            trackLayers.removeLayer(layer);
        }
    });
}

function getLineKey(line, lineKeys) {
    const key = [line.pointIds[0], line.pointIds.at(-1), line.pointIds.length].join();
    let part = 0;
    while (lineKeys.has(`${key}:${part}`)) {
        part++;
    }

    return `${key}:${part}`;
}

function isDrawnLine(layer, line) {
    const latlngs = layer.getLatLngs();

    return (
        layer.options.color === line.color &&
        !!layer.options.dashArray === !!line.waiting &&
        latlngs.length === line.vertices.length &&
        line.vertices.every((vertex, i) => TracksManager.isEqualPoints(latlngs[i], vertex))
    );
}

function createEditableLine({ map, ctx, line }) {
    const polyline = TrackLayerProvider.createPolyline({
        coords: TrackLayerProvider.toLatLngs(line.vertices),
        map,
        color: line.color,
        pointIds: line.pointIds,
        draggable: true,
    });
    polyline.options.lineKey = line.key;
    polyline.options.type = LOCAL_TRACKS_LAYERS_ID;
    if (line.waiting) {
        return polyline.setStyle(TEMP_LINE_STYLE);
    }

    return new EditablePolyline(map, ctx, polyline).create();
}

function createEditableMarker({ ctx, point }) {
    const pointLatLng = new L.LatLng(point.lat, point.lng);
    const options = { isRoutePoint: true, pointId: point.id, pointLatLng, type: LOCAL_TRACKS_LAYERS_ID };

    return new EditableMarker(ctx, pointLatLng, options).create();
}

function getPointsWithMarkers(map, points, dragged) {
    const bounds = map.getBounds();
    const thinned = points.length > POINTS_SIMPLIFY_THRESHOLD && map.getZoom() < POINTS_SIMPLIFY_ZOOM_THRESHOLD;

    return points.filter(
        (point, index) =>
            dragged.has(point.id) ||
            ((!thinned || index % 30 === 0) && bounds.contains(new L.LatLng(point.lat, point.lng)))
    );
}

// change layers view->editable
function createEditableLayers(map, ctx, ctxTrack, layers) {
    const res = [];
    const pointsGroups = getResolvedPointsGroups(ctxTrack);
    layers.forEach((layer) => {
        if (layer instanceof L.Marker) {
            if (!layer.options.wpt || isWptGroupShown(pointsGroups, layer.options.category ?? '')) {
                res.push(new EditableMarker(ctx, layer.getLatLng(), layer.options).create());
            }
        }
        map.removeLayer(layer);
    });
    return res;
}
