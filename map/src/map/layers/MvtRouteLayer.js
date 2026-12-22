import { useContext, useEffect, useRef } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import AppContext, { OBJECT_TYPE_TRAVEL } from '../../context/AppContext';
import MapContext from '../../context/MapContext';
import { GPX, MENU_INFO_OPEN_SIZE } from '../../manager/GlobalManager';
import TracksManager, { getTrackPoints } from '../../manager/track/TracksManager';
import MarkerOptions from '../markers/MarkerOptions';
import { applyZoomToFit } from '../util/MapManager';
import { getRouteName, loadRouteTrack } from '../util/MvtRouteTrack';

const ROUTE_COLOR = '#212121';
const ROUTE_WIDTH = 6;
const HALO_COLOR = '#ffffff';
const HALO_WIDTH = 11;

// OSM route (route relation from the OsmAnd vector map) opened as a track: the menu of travel tracks
// (Save to Cloud, Download), see openMvtRoute(). The layer loads the route geometry and draws it.
export function openMvtRoute(ctx, { feature, latlng, tileUrl }) {
    const properties = feature.properties;
    const name = getRouteName(properties);
    ctx.setCurrentObjectType(OBJECT_TYPE_TRAVEL);
    ctx.setInfoBlockWidth(MENU_INFO_OPEN_SIZE + 'px');
    ctx.setSelectedGpxFile({
        id: properties.route_id,
        name,
        description: properties.description ?? '',
        activity: properties.route_activity_type,
        type: GPX,
        osmRoute: { routeId: properties.route_id, tileUrl, latlng, properties },
    });
    ctx.setUpdateInfoBlock(true);
}

export default function MvtRouteLayer() {
    const ctx = useContext(AppContext);
    const mtx = useContext(MapContext);

    const map = useMap();

    const layerRef = useRef(null);

    const file = ctx.selectedGpxFile;
    const osmRoute = file?.osmRoute;
    const loaded = osmRoute && file.tracks;

    // load the opened route, once per route
    useEffect(() => {
        if (!osmRoute || loaded) {
            return;
        }
        let cancelled = false;
        loadRouteTrack(osmRoute).then((track) => {
            if (cancelled || !track) {
                return;
            }
            ctx.setSelectedGpxFile((prev) =>
                prev?.osmRoute?.routeId === osmRoute.routeId
                    ? { ...track, ...prev, tracks: track.tracks, analysis: track.analysis, points: track.points }
                    : prev
            );
            ctx.setUpdateInfoBlock(true);
        });

        return () => {
            cancelled = true;
        };
    }, [osmRoute?.routeId, loaded]);

    // draw the loaded route, as an opened travel track
    useEffect(() => {
        removeLayer();
        if (!loaded) {
            return undefined;
        }
        const segments = getSegments(file);
        if (segments.length === 0) {
            return undefined;
        }
        const halos = segments.map(
            (segment) =>
                new L.Polyline(segment, { color: HALO_COLOR, weight: HALO_WIDTH, opacity: 0.9, interactive: false })
        );
        const lines = segments.map(
            (segment) => new L.Polyline(segment, { color: ROUTE_COLOR, weight: ROUTE_WIDTH, interactive: false })
        );
        const longest = segments.reduce((a, b) => (b.length > a.length ? b : a));
        const markers = [
            new L.Marker(longest[0], { icon: MarkerOptions.options.trackStart, interactive: false }),
            new L.Marker(longest.at(-1), { icon: MarkerOptions.options.trackEnd, interactive: false }),
        ];
        layerRef.current = new L.FeatureGroup([...halos, ...lines, ...markers]).addTo(map);
        applyZoomToFit({ map, mtx, bounds: layerRef.current.getBounds() });

        return removeLayer;
    }, [osmRoute?.routeId, loaded]);

    function removeLayer() {
        if (layerRef.current) {
            map.removeLayer(layerRef.current);
            layerRef.current = null;
        }
    }

    return null;
}

// track segments are joined with gap points
function getSegments(track) {
    const segments = [];
    let current = [];
    getTrackPoints(track).forEach((point) => {
        if (point.profile === TracksManager.PROFILE_GAP) {
            current.push([point.lat, point.lng]);
            segments.push(current);
            current = [];
        } else {
            current.push([point.lat, point.lng]);
        }
    });
    segments.push(current);

    return segments.filter((segment) => segment.length > 1);
}
