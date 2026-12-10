import { useEffect, useRef, useState } from 'react';

// PROTOTYPE #3479/#3480: one cursor for the track chart and the road attribute bars (iOS RouteChartSynchronizer):
// a position along the route as a share of its distance (0..1), and the chart it came from.
const EVENT = 'osmand-route-cursor';

export function emitRouteCursor(fraction, source) {
    window.dispatchEvent(new CustomEvent(EVENT, { detail: fraction == null ? null : { fraction, source } }));
}

export function useRouteCursor() {
    const [cursor, setCursor] = useState(null);
    useEffect(() => {
        const listener = (e) => setCursor(e.detail);
        window.addEventListener(EVENT, listener);
        return () => window.removeEventListener(EVENT, listener);
    }, []);
    return cursor;
}

// the vertical line of the selected place (iOS chartSliderLine)
export const CURSOR_LINE_COLOR = '#5c5c5c';

// the visible part of the route after a zoom of the track chart (iOS syncViewPort), shares of the distance
const VIEWPORT_EVENT = 'osmand-route-viewport';
let lastViewport = null;

export function emitRouteViewport(range) {
    lastViewport = range;
    window.dispatchEvent(new CustomEvent(VIEWPORT_EVENT, { detail: range }));
}

export function useRouteViewport() {
    const [range, setRange] = useState(lastViewport);
    useEffect(() => {
        const listener = (e) => setRange(e.detail);
        window.addEventListener(VIEWPORT_EVENT, listener);
        return () => window.removeEventListener(VIEWPORT_EVENT, listener);
    }, []);
    return range;
}

// a request to show one part of the route (iOS "Analyze on map" of a track segment): shares of the distance for
// the track chart, points for the map. Kept until a chart takes it, because the chart may only appear after it.
const ZOOM_EVENT = 'osmand-route-zoom';
let pendingZoom = null;

export function emitRouteZoom(request) {
    pendingZoom = request;
    window.dispatchEvent(new CustomEvent(ZOOM_EVENT, { detail: request }));
}

export function useRouteZoom(handler, { takePending = false } = {}) {
    const ref = useRef(handler);
    ref.current = handler;
    useEffect(() => {
        if (takePending && pendingZoom) {
            ref.current(pendingZoom);
            pendingZoom = null;
        }
        const listener = (e) => {
            if (takePending) {
                pendingZoom = null;
            }
            ref.current(e.detail);
        };
        window.addEventListener(ZOOM_EVENT, listener);
        return () => window.removeEventListener(ZOOM_EVENT, listener);
    }, []);
}
