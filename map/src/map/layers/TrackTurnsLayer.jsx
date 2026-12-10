import { useContext, useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import { renderToStaticMarkup } from 'react-dom/server';
import AppContext from '../../context/AppContext';
import { codeToString, getIconByTurnDescription } from '../../infoblock/components/tabs/TurnsTab';

// PROTOTYPE #3480: the turns of an opened track on the map ("Show on map" in its Turn-by-turn section).
// They stay while the same track is open, also on the other tabs.
const EVENT = 'osmand-track-turns';
let shown = null; // { trackName, turns: [{ lat, lng, description, iconKey, lanes, next }] }

const FOCUS_EVENT = 'osmand-track-turn-focus';
const BLUE = '#237bff';

// TurnType.lanesToString: lanes split by "|", "+" marks a lane to take, inside a lane "," splits the primary
// turn from the secondary (and tertiary) ones
export function parseLanes(lanes) {
    return String(lanes ?? '')
        .split('|')
        .filter(Boolean)
        .map((lane) => ({ active: lane.startsWith('+'), turns: lane.replace('+', '').split(',') }));
}

// one turn of the list on the map: move there and open its card
export function focusTrackTurn(index) {
    window.dispatchEvent(new CustomEvent(FOCUS_EVENT, { detail: index }));
}

const STYLE_ID = 'osmand-turns-style';
const CSS = `
.osmand-turn-marker { background: none; border: none; }
.osmand-turn-marker > div {
    width: 22px; height: 22px; border-radius: 50%; background: ${BLUE}; border: 2px solid #fff;
    box-sizing: border-box; display: flex; align-items: center; justify-content: center;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
}
.leaflet-tooltip.osmand-turn-tip {
    padding: 8px 10px; border: none; border-radius: 10px; background: #fff; color: #212121;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2); font: 14px/1.3 Roboto, sans-serif; white-space: normal;
    width: max-content; max-width: 240px;
}
.leaflet-tooltip-top.osmand-turn-tip::before { border-top-color: #fff; }
.osmand-turn-tip .row { display: flex; gap: 8px; align-items: flex-start; }
.osmand-turn-tip .turn { flex: none; display: flex; color: ${BLUE}; }
.osmand-turn-tip .text { font-weight: 500; }
.osmand-turn-tip .lanes { display: inline-flex; gap: 2px; margin-top: 4px; padding: 1px 2px; border-radius: 4px; background: #eef0f3; }
.osmand-turn-tip .lane { position: relative; display: inline-flex; }
.osmand-turn-tip .lane .second { position: absolute; left: 0; top: 0; opacity: 0.45; }
.osmand-turn-tip .next { color: ${BLUE}; font-size: 13px; margin-top: 2px; }
`;

function ensureStyle() {
    if (!document.getElementById(STYLE_ID)) {
        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = CSS;
        document.head.appendChild(style);
    }
}

function iconSvg(description, size, color) {
    const { icon } = getIconByTurnDescription({ description, finish: false });
    return icon
        ? renderToStaticMarkup(icon).replace('<svg', `<svg style="width:${size}px;height:${size}px;fill:${color}"`)
        : '';
}

function markerIcon(turn) {
    return L.divIcon({
        className: 'osmand-turn-marker',
        iconSize: [22, 22],
        iconAnchor: [11, 11],
        html: `<div>${iconSvg(turn.iconKey ?? '', 15, '#fff')}</div>`,
    });
}

function lanesHtml(lanes) {
    const parsed = parseLanes(lanes);
    if (!parsed.length) {
        return '';
    }
    const cells = parsed
        .map(({ active, turns }) => {
            const color = active ? BLUE : '#9e9e9e';
            const second = turns[1] ? `<span class="second">${iconSvg(codeToString(turns[1]), 18, color)}</span>` : '';
            return `<span class="lane">${iconSvg(codeToString(turns[0]), 18, color)}${second}</span>`;
        })
        .join('');
    return `<div class="lanes">${cells}</div>`;
}

// [turn arrow] maneuver and street / distance to the next turn / lanes, as a row of the list
function tipHtml(turn) {
    const esc = (v) => String(v ?? '').replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
    const next = turn.next ? `<div class="next">${esc(turn.next)}</div>` : '';
    return (
        `<div class="row"><span class="turn">${iconSvg(turn.iconKey ?? '', 24, BLUE)}</span>` +
        `<div><div class="text">${esc(turn.description)}</div>${next}${lanesHtml(turn.lanes)}</div></div>`
    );
}

export function showTrackTurns(value) {
    shown = value;
    window.dispatchEvent(new CustomEvent(EVENT, { detail: value }));
}

export function trackTurnsShownFor(trackName) {
    return !!trackName && shown?.trackName === trackName;
}

export default function TrackTurnsLayer() {
    const ctx = useContext(AppContext);
    const map = useMap();
    const trackName = ctx.selectedGpxFile?.name;

    useEffect(() => {
        ensureStyle();
        let layer = null;
        let markers = [];
        const draw = (value) => {
            if (layer) {
                map.removeLayer(layer);
                layer = null;
            }
            markers = (value?.turns ?? []).map((turn) =>
                turn.lat == null
                    ? null
                    : L.marker([turn.lat, turn.lng], { icon: markerIcon(turn), riseOnHover: true }).bindTooltip(
                          tipHtml(turn),
                          { direction: 'top', offset: [0, -12], className: 'osmand-turn-tip', opacity: 1 }
                      )
            );
            const shownMarkers = markers.filter(Boolean);
            if (shownMarkers.length) {
                layer = L.layerGroup(shownMarkers).addTo(map);
            }
        };
        const focus = (e) => {
            const marker = markers[e.detail];
            if (marker) {
                map.setView(marker.getLatLng(), Math.max(map.getZoom(), 17));
                markers.forEach((m) => m?.closeTooltip());
                marker.openTooltip();
            }
        };
        draw(shown);
        const listener = (e) => draw(e.detail);
        window.addEventListener(EVENT, listener);
        window.addEventListener(FOCUS_EVENT, focus);
        return () => {
            window.removeEventListener(EVENT, listener);
            window.removeEventListener(FOCUS_EVENT, focus);
            layer && map.removeLayer(layer);
        };
    }, [map]);

    // another track (or none): hide them
    useEffect(() => {
        if (shown && shown.trackName !== trackName) {
            showTrackTurns(null);
        }
    }, [trackName]);

    return null;
}
