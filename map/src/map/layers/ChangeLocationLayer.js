import { useContext, useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import AppContext from '../../context/AppContext';
import { calcVisibleCenterPx } from './MapStateLayer';

/**
 * Edit favorite → Change location (as Android's "Change marker position"):
 * a copy of the selected pin is fixed in the centre of the visible map, the user moves the map under it.
 * ctx.changeLocation = { start, infoBlockWidthPx } turns the mode on; the layer writes the centre
 * back to ctx.changeLocation.center when the map stops. Apply / Cancel are handled by the edit panel.
 */
function findPointMarker(map, pointId) {
    let found = null;
    map.eachLayer((layer) => {
        if (!found && layer instanceof L.Marker && layer.options?.pointId === pointId) {
            found = layer;
        }
    });
    return found;
}

export default function ChangeLocationLayer() {
    const ctx = useContext(AppContext);
    const map = useMap();

    const active = !!ctx.changeLocation;

    useEffect(() => {
        if (!active || !map) return;

        const { start, infoBlockWidthPx, pointId } = ctx.changeLocation;
        const container = map.getContainer();

        const centerPx = () => {
            const c = calcVisibleCenterPx(map, infoBlockWidthPx);
            return c ? L.point(c.x, c.y) : map.getSize().divideBy(2);
        };
        const centerLatLng = () => map.containerPointToLatLng(centerPx());

        // the real pin hides; a still copy of it sits over the map, its tip on the visible centre
        // PROTOTYPE #3480: "Move Point" of a route point takes the point's own marker
        const pin = pointId != null ? findPointMarker(map, pointId) : ctx.selectedCreatedLayerRef?.current;
        const pinEl = pin?.getElement?.();
        const icon = pin?.options?.icon?.options;
        const overlay = document.createElement('div');
        overlay.className = 'change-location-pin';
        overlay.style.cssText = 'position:absolute;z-index:650;pointer-events:none;';
        if (icon?.html) {
            const anchor = L.point(icon.iconAnchor ?? [0, 0]);
            overlay.innerHTML = icon.html;
            const place = () => {
                const c = centerPx();
                overlay.style.left = `${c.x - anchor.x}px`;
                overlay.style.top = `${c.y - anchor.y}px`;
            };
            place();
            map.on('resize', place);
            overlay._place = place;
        }
        container.appendChild(overlay);
        if (pinEl) pinEl.style.visibility = 'hidden';

        // zoom keeps the point under the pin: zoom around the visible centre, not the cursor/container
        const wheelOpt = map.options.scrollWheelZoom;
        const dblOpt = map.options.doubleClickZoom;
        map.setZoom = (zoom, options) => map.setZoomAround(centerPx(), zoom, options);
        map.options.scrollWheelZoom = 'center';
        map.options.doubleClickZoom = 'center';

        const settle = () => {
            const ll = centerLatLng();
            ctx.setChangeLocation((prev) =>
                prev && !(prev.center?.lat === ll.lat && prev.center?.lng === ll.lng)
                    ? { ...prev, center: { lat: ll.lat, lng: ll.lng } }
                    : prev
            );
        };
        // a click on the map must not select or open anything while the map is a picker
        const blockClick = (e) => {
            if (e.target === container || e.target.closest?.('.leaflet-map-pane')) {
                e.stopPropagation();
                e.preventDefault();
            }
        };

        map.on('moveend', settle);
        container.addEventListener('click', blockClick, true);
        container.addEventListener('contextmenu', blockClick, true);

        // bring the point under the pin (animated: the pin stays, the map slides)
        const s = map.latLngToContainerPoint(L.latLng(start));
        const c = centerPx();
        if (Math.abs(s.x - c.x) > 0.5 || Math.abs(s.y - c.y) > 0.5) {
            map.panBy([s.x - c.x, s.y - c.y], { animate: true });
        } else {
            settle();
        }

        return () => {
            map.off('moveend', settle);
            if (overlay._place) map.off('resize', overlay._place);
            container.removeEventListener('click', blockClick, true);
            container.removeEventListener('contextmenu', blockClick, true);
            delete map.setZoom; // back to L.Map.prototype.setZoom
            map.options.scrollWheelZoom = wheelOpt;
            map.options.doubleClickZoom = dblOpt;
            overlay.remove();
            const el =
                (pointId != null
                    ? findPointMarker(map, pointId)
                    : ctx.selectedCreatedLayerRef?.current
                )?.getElement?.() ?? pinEl;
            if (el) el.style.visibility = '';
            if (pinEl && pinEl !== el) pinEl.style.visibility = '';
        };
    }, [active]);

    return null;
}
