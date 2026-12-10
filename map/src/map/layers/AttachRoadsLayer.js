import { useContext, useEffect } from 'react';
import L from 'leaflet';
import { useMap } from 'react-leaflet';
import AppContext from '../../context/AppContext';

// Prototype #3479: draws the result of "Attach to the roads" over the recorded track until it is saved or discarded.
export default function AttachRoadsLayer() {
    const ctx = useContext(AppContext);
    const map = useMap();
    const points = ctx.attachRoads?.points;
    const sameTrack = ctx.attachRoads?.trackName === ctx.selectedGpxFile?.name;

    useEffect(() => {
        if (!points?.length || !sameTrack) {
            return;
        }
        const latlngs = points
            .filter((p) => Number.isFinite(p.lat) && Number.isFinite(p.lng))
            .map((p) => [p.lat, p.lng]);
        const casing = new L.Polyline(latlngs, { color: '#ffffff', weight: 9, opacity: 0.9, interactive: false });
        const line = new L.Polyline(latlngs, { color: '#237bff', weight: 5, interactive: false });
        casing.addTo(map);
        line.addTo(map);
        return () => {
            map.removeLayer(line);
            map.removeLayer(casing);
        };
    }, [points, sameTrack]);

    return null;
}
