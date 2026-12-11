import { useContext, useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import AppContext from '../../context/AppContext';
import { calcVisibleCenterPoint, panToVisibleCenter } from './MapStateLayer';
import { buildSelectedIcon } from '../util/MarkerSelectionService';
import { createPoiIcon, ICONS_PREFIX } from '../markers/MarkerOptions';
import styles from '../map.module.css';

const MAX_ROUNDING_PX = 1;

// Edit favorite → Change location: the pin stays in the visible centre, the map moves under it
export default function ChangeLocationLayer() {
    const ctx = useContext(AppContext);
    const map = useMap();

    useEffect(() => {
        if (!ctx.changeLocation || !map) {
            return;
        }

        const { start, infoBlockWidthPx } = ctx.changeLocation;
        const container = map.getContainer();

        const centerPx = () => calcVisibleCenterPoint(map, infoBlockWidthPx);
        const centerLatLng = () => map.containerPointToLatLng(centerPx());

        // the favorite's own pin hides; a pin of its appearance sits over the map, its tip on the visible centre
        const pin = ctx.selectedCreatedLayerRef?.current;
        const ownPin = pin?.getLatLng?.().equals(L.latLng(start)) ? pin : null;
        const appearance = ctx.addFavorite?.previewAppearance;
        const icon = appearance
            ? buildSelectedIcon({
                  ...appearance,
                  iconHtml: createPoiIcon({ ...appearance, icon: ICONS_PREFIX + appearance.icon }).options.html,
              }).options
            : null;
        const anchor = L.point(icon?.iconAnchor ?? [0, 0]);
        const overlay = L.DomUtil.create('div', styles.changeLocationPin, container);
        overlay.innerHTML = icon?.html ?? '';
        const place = () => {
            const c = centerPx();
            overlay.style.left = `${c.x - anchor.x}px`;
            overlay.style.top = `${c.y - anchor.y}px`;
        };
        place();
        map.on('resize', place);
        const setOwnPinVisibility = (visibility) => {
            const el = ownPin?.getElement?.();
            if (el) el.style.visibility = visibility;
        };
        setOwnPinVisibility('hidden');

        // zoom keeps the point under the pin: zoom around the visible centre, not the cursor/container
        const dblOpt = map.options.doubleClickZoom;
        map.options.doubleClickZoom = 'center';

        let point = L.latLng(start);
        let zoom = map.getZoom();
        let lastOffset = L.point(0, 0);
        const offsetFromPin = () => map.latLngToContainerPoint(point).subtract(centerPx());

        const settle = () => {
            const offset = offsetFromPin();
            const drift = offset.subtract(lastOffset.multiplyBy(2 ** (map.getZoom() - zoom)));
            const zoomed = map.getZoom() !== zoom;
            zoom = map.getZoom();
            if (Math.abs(drift.x) > MAX_ROUNDING_PX || Math.abs(drift.y) > MAX_ROUNDING_PX) {
                point = centerLatLng();
                ctx.setChangeLocation((prev) =>
                    prev ? { ...prev, center: { lat: point.lat, lng: point.lng } } : prev
                );
            } else if (zoomed) {
                map.panBy(offset, { animate: false });
            }
            lastOffset = offsetFromPin();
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
        panToVisibleCenter(map, start, infoBlockWidthPx);

        return () => {
            map.off('moveend', settle);
            map.off('resize', place);
            container.removeEventListener('click', blockClick, true);
            container.removeEventListener('contextmenu', blockClick, true);
            map.options.doubleClickZoom = dblOpt;
            overlay.remove();
            setOwnPinVisibility('');
        };
    }, [!!ctx.changeLocation]);

    return null;
}
