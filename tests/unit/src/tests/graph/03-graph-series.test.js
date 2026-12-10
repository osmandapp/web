import { act, createElement } from 'react';
import AppContext from '@map/context/AppContext';
import GpxGraphProvider from '@map/graph/track/GpxGraphProvider';
import { createEditorPoint, createTrack } from '../../util/fixtures/tracks';
import { mountRoot } from '../../util/reactRoot';

const trackFrom = (first, extra = {}) => ({
    ...createTrack({
        name: 'run.gpx',
        tracks: [{ points: [first, first + 1, first + 2].map((i) => ({ ...createEditorPoint(i), ele: 100 + i })) }],
    }),
    analysis: { hasElevationData: true },
    ...extra,
});

const isElevationShown = () => document.getElementById('se-graph-Elevation').checked;

test('a series hidden in the own track is shown in the shared track of the same name', () => {
    const view = mountRoot();
    const show = (selectedGpxFile) =>
        act(() =>
            view.root.render(
                createElement(
                    AppContext.Provider,
                    { value: { selectedGpxFile, unitsSettings: { len: 'si_km_m', speed: 'si_kmh' } } },
                    createElement(GpxGraphProvider)
                )
            )
        );

    show(trackFrom(0));
    act(() => document.getElementById('se-graph-Elevation').click());
    expect(isElevationShown()).toBe(false);

    show(trackFrom(10, { sharedWithMe: true }));
    expect(isElevationShown()).toBe(true);

    view.unmount();
});
