import { useContext, useEffect, useRef } from 'react';
import L from 'leaflet';
import { useMap } from 'react-leaflet';
import { useTranslation } from 'react-i18next';
import AppContext from '../../context/AppContext';
import ReachabilityContext from '../../context/ReachabilityContext';
import MarkerOptions from '../markers/MarkerOptions';
import { ensureLeafletPane } from '../util/LayerUtils';
import { REACHABILITY_PANE_Z_INDEX } from '../util/ZIndexes';
import { isGlide, paintField, UNREACHED, valueAt } from '../util/Reachability';
import { formatSmallLength } from '../../menu/settings/units/UnitsConverter';

const REACHABILITY_PANE = 'reachabilityPane';
const PICK_CURSOR_CLASS = 'travel-search-cursor';

export default function ReachabilityLayer() {
    const ctx = useContext(AppContext);
    const rtx = useContext(ReachabilityContext);

    const { t } = useTranslation();

    const map = useMap();
    const canvasRef = useRef(null);

    const {
        openReachability,
        reachabilityPoint: point,
        reachabilityField: field,
        reachabilitySettings: settings,
    } = rtx;

    useEffect(() => {
        if (!openReachability) {
            return;
        }
        const container = map.getContainer();
        const pickPoint = (e) => rtx.setReachabilityPoint(toPoint(e.latlng));
        L.DomUtil.addClass(container, PICK_CURSOR_CLASS);
        map.on('click', pickPoint);

        return () => {
            map.off('click', pickPoint);
            L.DomUtil.removeClass(container, PICK_CURSOR_CLASS);
        };
    }, [openReachability]);

    useEffect(() => {
        if (!openReachability || !point) {
            return;
        }
        const marker = L.marker([point.lat, point.lng], { icon: MarkerOptions.options.startIcon, draggable: true });
        marker.on('dragend', () => rtx.setReachabilityPoint(toPoint(marker.getLatLng())));
        marker.addTo(map);

        return () => {
            map.removeLayer(marker);
        };
    }, [openReachability, point]);

    useEffect(() => {
        if (!openReachability || !field) {
            return;
        }
        ensureLeafletPane(map, REACHABILITY_PANE, REACHABILITY_PANE_Z_INDEX);
        canvasRef.current = document.createElement('canvas');
        const overlay = L.svgOverlay(canvasRef.current, field.bounds, { pane: REACHABILITY_PANE });
        overlay.addTo(map);

        return () => {
            map.removeLayer(overlay);
        };
    }, [openReachability, field]);

    useEffect(() => {
        if (openReachability && field) {
            paintField(canvasRef.current, field, settings);
        }
    }, [openReachability, field, settings.minutes]);

    useEffect(() => {
        if (!openReachability || !field) {
            return;
        }
        const tooltip = L.tooltip({ direction: 'right', offset: [14, 0] });
        const showValue = (e) => {
            const value = valueAt(field, e.latlng);
            if (value === UNREACHED || (!isGlide(settings.mode) && value > settings.minutes * 60)) {
                map.closeTooltip(tooltip);
                return;
            }
            const text = isGlide(settings.mode)
                ? t('web:reachability_height_left', { height: formatSmallLength(value, ctx, t) })
                : `${Math.round(value / 60)} ${t('shared_string_minute_lowercase')}`;
            tooltip.setLatLng(e.latlng).setContent(text);
            map.openTooltip(tooltip);
        };
        const hideValue = () => map.closeTooltip(tooltip);
        map.on('mousemove', showValue);
        map.on('mouseout', hideValue);

        return () => {
            map.off('mousemove', showValue);
            map.off('mouseout', hideValue);
            hideValue();
        };
    }, [openReachability, field, settings.mode, settings.minutes, ctx.unitsSettings, t]);

    return null;
}

function toPoint(latlng) {
    const { lat, lng } = latlng.wrap();

    return { lat, lng };
}
