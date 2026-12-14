import { act, createElement } from 'react';
import AppContext from '@map/context/AppContext';
import WaypointsTab from '@map/infoblock/components/tabs/WaypointsTab';
import { mountRoot } from '../../util/reactRoot';
import { createTrack } from '../../util/fixtures/tracks';

const own = createTrack({ name: 'run.gpx', wpts: [{ name: 'Own', lat: 50, lon: 30 }] });
const shared = {
    ...createTrack({ name: 'run.gpx', wpts: [{ name: 'Shared', lat: 51, lon: 31 }] }),
    sharedWithMe: true,
};

const rows = () => [...document.querySelectorAll('[id^="se-wpt-row-"]')].map((row) => row.id);
const isGroupOpen = () => !!document.querySelector('[data-testid="ExpandLessIcon"]');

describe('the Points tab of an own and a shared track of one name', () => {
    let view;
    const show = (selectedGpxFile) =>
        act(() =>
            view.root.render(
                createElement(AppContext.Provider, { value: { selectedGpxFile } }, createElement(WaypointsTab))
            )
        );

    beforeEach(() => {
        view = mountRoot();
    });

    afterEach(() => view.unmount());

    test('the shared track opened after the own one lists its own points', () => {
        show(own);
        expect(rows()).toEqual(['se-wpt-row-Own']);

        show(shared);
        expect(rows()).toEqual(['se-wpt-row-Shared']);
    });

    test('a group folded in the own track is open in the shared track', () => {
        show(own);
        act(() => document.getElementById('se-wpt-group-header-waypoints').click());
        expect(isGroupOpen()).toBe(false);

        show(shared);
        expect(isGroupOpen()).toBe(true);
    });
});
