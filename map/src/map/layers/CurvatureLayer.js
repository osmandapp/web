import { useContext, useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import debounce from 'lodash-es/debounce';
import AppContext, { isTrack } from '../../context/AppContext';
import { apiGet } from '../../util/HttpApi';
import { CURVATURE_COLORS, CURVY_MODE_OFF, getCurvyMode } from '../../store/geoRouter/curvature';

const ROADS_PANE = 'curvy-roads';
const ROADS_PANE_Z_INDEX = 390; // under the route
const ROUTE_PANE = 'route-curvature';
const ROUTE_PANE_Z_INDEX = 410; // over the route
const ROUTE_OUTLINE_COLOR = '#1b2733';
const MOVE_DEBOUNCE_MS = 400;
const ABORT_KEY = 'curvy-roads';

function getPane(map, name, zIndex) {
    if (!map.getPane(name)) {
        map.createPane(name).style.zIndex = zIndex;
        // clicks go to the route and the map below
        map.getPane(name).style.pointerEvents = 'none';
    }

    return name;
}

export default function CurvatureLayer() {
    const map = useMap();
    const ctx = useContext(AppContext);
    const { routeObject } = ctx;

    const showRoads = routeObject.getOption('route.map.curvyRoads');
    const route = routeObject.getRoute();
    const curvyMode = getCurvyMode(routeObject.getParams()) !== CURVY_MODE_OFF;
    const showSections = (curvyMode || showRoads) && !isTrack(ctx) && !routeObject.getOption('route.map.conceal');

    useEffect(() => {
        const main = route?.features?.[0];
        const sections = main?.properties?.curvature?.sections;
        if (!sections || !showSections) {
            return;
        }
        const pane = getPane(map, ROUTE_PANE, ROUTE_PANE_Z_INDEX);
        const line = main.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
        const options = { pane, interactive: false };
        const group = L.layerGroup([
            L.polyline(line, { ...options, color: ROUTE_OUTLINE_COLOR, weight: 10 }),
            L.polyline(line, { ...options, color: '#ffffff', weight: 8 }),
            ...sections.map(([from, to, c]) =>
                L.polyline(line.slice(from, to + 1), { ...options, color: CURVATURE_COLORS[c], weight: 5 })
            ),
        ]).addTo(map);

        return () => group.remove();
    }, [route, showSections]);

    useEffect(() => {
        if (!showRoads) {
            return;
        }
        const renderer = L.canvas({ pane: getPane(map, ROADS_PANE, ROADS_PANE_Z_INDEX), padding: 0.3 });
        const group = L.layerGroup().addTo(map);
        let active = true;
        const load = async () => {
            const b = map.getBounds();
            const query =
                `north=${b.getNorth().toFixed(4)}&south=${b.getSouth().toFixed(4)}` +
                `&west=${b.getWest().toFixed(4)}&east=${b.getEast().toFixed(4)}&zoom=${Math.floor(map.getZoom())}`;
            const res = await apiGet(`${process.env.REACT_APP_ROUTING_API_SITE}/routing/curvy-roads?${query}`, {
                apiCache: true,
                abortControllerKey: ABORT_KEY,
            });
            if (!active || !res?.ok || !Array.isArray(res.data)) {
                return;
            }
            group.clearLayers();
            res.data.forEach(([c, , highway, flat]) => {
                const line = [];
                for (let i = 0; i < flat.length; i += 2) {
                    line.push([flat[i], flat[i + 1]]);
                }
                group.addLayer(
                    L.polyline(line, {
                        renderer,
                        color: CURVATURE_COLORS[c],
                        weight: highway === 'unclassified' ? 1.5 : 3,
                        opacity: 0.75,
                        interactive: false,
                    })
                );
            });
        };
        const onMove = debounce(load, MOVE_DEBOUNCE_MS);
        load();
        map.on('moveend', onMove);

        return () => {
            active = false;
            onMove.cancel();
            map.off('moveend', onMove);
            group.remove();
            renderer.remove();
        };
    }, [showRoads]);

    return null;
}
