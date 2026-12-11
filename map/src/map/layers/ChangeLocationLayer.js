import { useContext, useEffect, useMemo, useState } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import AppContext from '../../context/AppContext';
import { calcVisibleCenterPoint, panToVisibleCenter } from './MapStateLayer';
import { buildSelectedIcon } from '../util/MarkerSelectionService';
import { createPoiIcon, ICONS_PREFIX } from '../markers/MarkerOptions';
import { MAP_CENTER_ICON_Z_INDEX } from '../util/ZIndexes';
import styles from '../map.module.css';

const ZOOM_ROUNDING_TOLERANCE_PX = 1;

// Edit favorite → Change location: the pin stays in the visible centre, the map moves under it
export default function ChangeLocationLayer() {
    const ctx = useContext(AppContext);
    const map = useMap();

    const [pinPositionPx, setPinPositionPx] = useState(null);

    const pinIcon = useMemo(() => {
        const appearance = ctx.addFavorite?.previewAppearance;
        if (!appearance) {
            return null;
        }
        const iconHtml = createPoiIcon({ ...appearance, icon: ICONS_PREFIX + appearance.icon }).options.html;

        return buildSelectedIcon({ ...appearance, iconHtml }).options;
    }, [ctx.addFavorite?.previewAppearance]);

    useEffect(() => {
        if (!ctx.changeLocation || !map) {
            return;
        }

        const { start, infoBlockWidthPx } = ctx.changeLocation;
        const container = map.getContainer();

        const centerPx = () => calcVisibleCenterPoint(map, infoBlockWidthPx);
        const centerLatLng = () => map.containerPointToLatLng(centerPx());
        const updatePinPosition = () => setPinPositionPx(centerPx());
        updatePinPosition();
        map.on('resize', updatePinPosition);

        // the favorite's own pin hides under the centre pin
        const pin = ctx.selectedCreatedLayerRef?.current;
        const ownPinEl = pin?.getLatLng?.().equals(L.latLng(start)) ? pin.getElement?.() : null;
        if (ownPinEl) ownPinEl.style.visibility = 'hidden';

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
            if (Math.abs(drift.x) > ZOOM_ROUNDING_TOLERANCE_PX || Math.abs(drift.y) > ZOOM_ROUNDING_TOLERANCE_PX) {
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
            map.off('resize', updatePinPosition);
            container.removeEventListener('click', blockClick, true);
            container.removeEventListener('contextmenu', blockClick, true);
            map.options.doubleClickZoom = dblOpt;
            if (ownPinEl) ownPinEl.style.visibility = '';
        };
    }, [!!ctx.changeLocation]);

    if (!ctx.changeLocation || !pinPositionPx || !pinIcon) {
        return null;
    }

    const anchor = L.point(pinIcon.iconAnchor ?? [0, 0]);

    return (
        <div
            className={styles.changeLocationPin}
            style={{
                left: pinPositionPx.x - anchor.x,
                top: pinPositionPx.y - anchor.y,
                zIndex: MAP_CENTER_ICON_Z_INDEX,
            }}
            dangerouslySetInnerHTML={{ __html: pinIcon.html }}
        />
    );
}
