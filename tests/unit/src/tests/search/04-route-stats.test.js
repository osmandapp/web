import { getRouteStats } from '@map/manager/SearchManager';
import { OSM_PREFIX, POI_SUBTYPE } from '@map/infoblock/components/wpt/WptTagsProvider';
import { formatLength } from '@map/menu/settings/units/UnitsConverter';

function route(tags, subtype = 'routes_foot;wiki_place') {
    return {
        [POI_SUBTYPE]: subtype,
        ...Object.fromEntries(Object.entries(tags).map(([key, value]) => [OSM_PREFIX + key, value])),
    };
}

describe('getRouteStats: length, uphill and downhill of a route in the search results', () => {
    test('the length is in kilometres, a whole number too (EuroVelo 6 is 4450 km), uphill and downhill are in metres', () => {
        expect(getRouteStats(route({ distance: '50.2', diff_ele_up: '2460', diff_ele_down: '2910' }))).toEqual({
            length: 50200,
            uphill: 2460,
            downhill: 2910,
        });
        expect(getRouteStats(route({ distance: '4450' }))).toEqual({ length: 4450000, uphill: null, downhill: null });
    });

    test('uphill and downhill under 10 m are not shown', () => {
        expect(getRouteStats(route({ distance: '0.6', diff_ele_up: '6', diff_ele_down: '10' }))).toEqual({
            length: 600,
            uphill: null,
            downhill: 10,
        });
    });

    test('only a route or a ski piste with a length has statistics, whichever of its subtypes it is', () => {
        const stats = { length: 23200, uphill: null, downhill: null };

        expect(getRouteStats(route({ distance: '23.2' }, 'cycling_network_node;routes_cycling'))).toEqual(stats);
        expect(getRouteStats(route({ distance: '23.2' }, 'route_track'))).toEqual(stats);
        expect(getRouteStats(route({ distance: '23.2' }, 'piste_nordic;skiing'))).toEqual(stats);
        expect(getRouteStats(route({ distance: '23.2' }, 'information'))).toBeNull();
        expect(getRouteStats(route({ diff_ele_up: '120' }))).toBeNull();
        expect(getRouteStats(route({ distance: '0.0' }))).toBeNull();
    });
});

describe('formatLength: the values are rounded as in the Android search results', () => {
    const format = (meters, len = 'si_km_m') => formatLength(meters, { unitsSettings: { len } }, (key) => key);

    test('two decimals up to 10, one up to 100, none above, without trailing zeros', () => {
        expect(format(2464)).toBe('2.46 km');
        expect(format(50260)).toBe('50.3 km');
        expect(format(170200)).toBe('170 km');
        expect(format(1500)).toBe('1.5 km');
        expect(format(22000)).toBe('22 km');
    });

    test('the large unit of the user starts from a kilometre, a quarter of a mile or a nautical mile', () => {
        expect(format(544)).toBe('544 m');
        expect(format(1000)).toBe('1 km');
        expect(format(47, 'si_mi_feet')).toBe('154 foot');
        expect(format(544, 'si_mi_feet')).toBe('0.34 mile');
        expect(format(1800, 'si_nm_mt')).toBe('1800 m');
        expect(format(1840, 'si_nm_mt')).toBe('0.99 nmi');
    });
});
