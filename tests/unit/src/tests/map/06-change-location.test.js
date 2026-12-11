import { act, createElement, useContext, useState } from 'react';
import L from 'leaflet';
import AppContext from '@map/context/AppContext';
import MapStateLayer, { calcVisibleCenterPoint } from '@map/map/layers/MapStateLayer';
import ChangeLocationLayer from '@map/map/layers/ChangeLocationLayer';
import { createMap, finishFrames, holdMapAnimation, removeMap, renderWithMapContexts, wheel } from '../../util/map';

const INFO_BLOCK_WIDTH = 320;
const APPEARANCE = { color: '#eecc22', icon: 'special_star', background: 'circle' };

let map;
let view;
let changeLocation;
let setChangeLocation;

beforeEach(() => {
    holdMapAnimation();
    // zoom 7: half a pixel is about 400 m, a rounding error there is visible after zooming in
    map = createMap([50.45, 30.52], 7, { zoomSnap: 0.01, minZoom: 2, maxZoom: 20, scrollWheelZoom: false });
});

afterEach(() => {
    view?.unmount();
    removeMap(map);
});

// the edit panel owns ctx.changeLocation, the layers read and update it
function ChangeLocationState() {
    const ctx = useContext(AppContext);
    const [state, setState] = useState(null);
    changeLocation = state;
    setChangeLocation = setState;

    return createElement(
        AppContext.Provider,
        { value: { ...ctx, changeLocation: state, setChangeLocation: setState } },
        createElement(MapStateLayer),
        createElement(ChangeLocationLayer)
    );
}

function mountLayers({ selectedPin = null } = {}) {
    const ctx = {
        infoBlockWidth: `${INFO_BLOCK_WIDTH}px`,
        selectedCreatedLayerRef: { current: selectedPin },
        addFavorite: { previewAppearance: APPEARANCE },
    };
    const mtx = { setVisibleBboxInfo: jest.fn(), setZoomToFitInProgress: jest.fn() };
    view = renderWithMapContexts(createElement(ChangeLocationState), { ctx, mtx });
}

function openChangeLocation(start) {
    act(() => setChangeLocation({ start, infoBlockWidthPx: INFO_BLOCK_WIDTH, center: null }));
}

function closeChangeLocation() {
    act(() => setChangeLocation(null));
}

const pinPoint = () => calcVisibleCenterPoint(map, INFO_BLOCK_WIDTH);

function latLngUnderPin() {
    const { lat, lng } = map.containerPointToLatLng(pinPoint());

    return { lat, lng };
}

// a saved favorite is a fraction of a pixel away from any pixel the map can stop at
function pointNearPin() {
    return map.containerPointToLatLng(pinPoint().add([0.3, -0.4]));
}

function expectUnderPin(latlng) {
    const offset = map.latLngToContainerPoint(latlng).subtract(pinPoint());
    expect(Math.abs(offset.x)).toBeLessThanOrEqual(0.5);
    expect(Math.abs(offset.y)).toBeLessThanOrEqual(0.5);
}

test('the saved point stays under the pin when Change location opens and when the map zooms around it', () => {
    mountLayers();
    const start = pointNearPin();
    const zoom = map.getZoom();

    openChangeLocation(start);
    expect(changeLocation.center).toBeNull();

    // the wheel with the cursor far from the pin, then the keyboard +
    wheel(map, -300, L.point(700, 500));
    finishFrames();
    act(() => map.setZoom(map.getZoom() + 1));
    finishFrames();

    expect(map.getZoom()).toBeGreaterThan(zoom + 1);
    expect(changeLocation.center).toBeNull();
    expectUnderPin(start);
});

test('a drag and a jump to a near place at another zoom take the point under the pin', () => {
    mountLayers();
    openChangeLocation(pointNearPin());

    act(() => map.panBy([150, 60], { animate: false }));
    expect(changeLocation.center).toEqual(latLngUnderPin());

    // Find my position 300 m away: setView from zoom 7 to 17, 400 px at the new zoom
    const nearPlace = L.latLng(changeLocation.center.lat + 0.0027, changeLocation.center.lng);
    act(() => map.setView(nearPlace, 17, { animate: false }));
    expect(map.getZoom()).toBe(17);
    expect(map.getCenter().equals(nearPlace)).toBe(true);
    expect(changeLocation.center).toEqual(latLngUnderPin());
});

test('the centre pin shows the edited favorite and hides only its own selected pin', () => {
    const start = pointNearPin();

    // Edit from the My places list while the card of another object is open
    const otherPin = L.marker(map.getCenter(), { idObj: 'poi:1', icon: L.divIcon({ html: 'other object' }) }).addTo(
        map
    );
    mountLayers({ selectedPin: otherPin });
    openChangeLocation(start);
    const centrePin = map.getContainer().querySelector('.changeLocationPin');
    expect(centrePin.innerHTML).not.toBe('');
    expect(centrePin.innerHTML).not.toContain('other object');
    expect(otherPin.getElement().style.visibility).toBe('');
    closeChangeLocation();
    view.unmount();

    const ownPin = L.marker(start, { icon: L.divIcon() }).addTo(map);
    mountLayers({ selectedPin: ownPin });
    openChangeLocation(start);
    expect(ownPin.getElement().style.visibility).toBe('hidden');
    closeChangeLocation();
    expect(ownPin.getElement().style.visibility).toBe('');
});
