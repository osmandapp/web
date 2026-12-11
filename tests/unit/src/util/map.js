import { act, createElement } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import AppContext from '@map/context/AppContext';
import MapContext from '@map/context/MapContext';
import { mountRoot } from './reactRoot';

/** An 800×600 map without animations and controls, also returned by useMap(); removeMap() removes it with its container. */
export function createMap(center, zoom, options = {}) {
    const container = document.createElement('div');
    document.body.append(container);
    Object.defineProperties(container, {
        clientWidth: { value: 800 },
        clientHeight: { value: 600 },
    });
    const map = L.map(container, {
        zoomAnimation: false,
        fadeAnimation: false,
        zoomControl: false,
        attributionControl: false,
        ...options,
    }).setView(center, zoom);
    useMap.mockReturnValue(map);

    return map;
}

export function removeMap(map) {
    const container = map.getContainer();
    map.remove();
    container.remove();
}

/** Renders the element inside AppContext.Provider (ctx) and MapContext.Provider (mtx); rerender() gives them new values. */
export function renderWithMapContexts(element, { ctx, mtx }) {
    const { root, unmount } = mountRoot();
    const render = (values) =>
        act(() =>
            root.render(
                createElement(
                    AppContext.Provider,
                    { value: values.ctx },
                    createElement(MapContext.Provider, { value: values.mtx }, element)
                )
            )
        );
    render({ ctx, mtx });

    return { rerender: render, unmount };
}

let frames = new Map();

/** Leaflet's fractional zoom path with its animation frames held until nextFrame() / finishFrames() runs them. */
export function holdMapAnimation() {
    // jsdom has no CSS transforms; enable Leaflet's fractional zoom support.
    jest.replaceProperty(L.Browser, 'any3d', true);
    frames = new Map();
    let frameId = 0;
    jest.spyOn(L.Util, 'requestAnimFrame').mockImplementation((callback) => {
        frames.set(++frameId, callback);
        return frameId;
    });
    jest.spyOn(L.Util, 'cancelAnimFrame').mockImplementation((id) => frames.delete(id));
}

export function nextFrame() {
    const pending = [...frames.values()];
    frames.clear();
    act(() => pending.forEach((callback) => callback()));
}

/** Runs the held frames until the animation ends, checkFrame() after each of them. */
export function finishFrames(checkFrame = () => {}) {
    for (let i = 0; frames.size && i < 100; i++) {
        nextFrame();
        checkFrame();
    }
    expect(frames.size).toBe(0);
}

export function wheel(map, deltaY, point = L.point(400, 300), timeStamp = Date.now()) {
    const event = new WheelEvent('wheel', {
        deltaY,
        deltaMode: 0,
        clientX: point.x,
        clientY: point.y,
        cancelable: true,
    });
    Object.defineProperty(event, 'timeStamp', { value: timeStamp });
    map.getContainer().dispatchEvent(event);
}
