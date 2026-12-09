// OSM routes from the OsmAnd vector tiles (OBF route relations), switched on in Configure map > Routes.
// Settings follow the Android rendering attributes (RouteLayersHelper, routes.addon.render.xml).

export const ROUTE_ATTRS = {
    CYCLE: 'showCycleRoutes',
    CYCLE_NODE_NETWORK: 'showCycleNodeNetworkRoutes',
    MTB: 'showMtbRoutes',
    MTB_CLASSIFICATION: 'mtbClassification',
    HIKING: 'hikingRoutesOSMC',
    HIKING_VALUE: 'hikingRoutesOSMCValue',
    ALPINE: 'alpineHiking',
    ALPINE_SCHEME: 'alpineHikingScaleScheme',
    SKI: 'pisteRoutes',
    HORSE: 'horseRoutes',
    WHITE_WATER: 'whiteWaterSports',
    DIRTBIKE: 'showDirtbikeTrails',
    FITNESS: 'showFitnessTrails',
    RUNNING: 'showRunningRoutes',
};

export const MTB_SCALE = 'showMtbScale';
export const MTB_IMBA = 'showMtbScaleIMBATrails';
export const HIKING_OSMC = 'walkingRoutesOSMC';
export const HIKING_SCOPE = 'walkingRoutesScopeOSMC';
export const HIKING_NODES = 'walkingRoutesOSMCNodes';
export const SAC_SCALE = 'sacScale';
export const CAI_SCALE = 'caiScale';

export const DEFAULT_ROUTES_STATE = {
    [ROUTE_ATTRS.CYCLE]: false,
    [ROUTE_ATTRS.CYCLE_NODE_NETWORK]: false,
    [ROUTE_ATTRS.MTB]: false,
    [ROUTE_ATTRS.MTB_CLASSIFICATION]: MTB_SCALE,
    [ROUTE_ATTRS.HIKING]: false,
    [ROUTE_ATTRS.HIKING_VALUE]: HIKING_OSMC,
    [ROUTE_ATTRS.ALPINE]: false,
    [ROUTE_ATTRS.ALPINE_SCHEME]: SAC_SCALE,
    [ROUTE_ATTRS.SKI]: false,
    [ROUTE_ATTRS.HORSE]: false,
    [ROUTE_ATTRS.WHITE_WATER]: false,
    [ROUTE_ATTRS.DIRTBIKE]: false,
    [ROUTE_ATTRS.FITNESS]: false,
    [ROUTE_ATTRS.RUNNING]: false,
};

const SOURCE = 'osm';
const SOURCE_LAYER = 'osmand';
const LAYER_PREFIX = 'osmand-routes-';
const SHIELD_IMAGE_PREFIX = 'osmand-routes-shield:';

const ACTIVITY = ['get', 'route_activity_type'];
const ROUTE_TYPE = ['get', 'route_type'];
const MTB_ACTIVITIES = ['mountain_biking', 'e_mountain_bike'];
const RUNNING_ACTIVITIES = ['road_running', 'trail_running'];
const DIRTBIKE_ACTIVITIES = ['off_road_motorcycling_dirt_biking', 'motocross', 'enduro_motorcycling'];
const NO_ROUTE_ID = ['!', ['has', 'route_id']];
// route relations: lines with route_id, route_type and route_activity_type (see OsmRouteType, activities.json)
const ROUTE_RELATION = [
    'all',
    ['has', 'route_id'],
    ['in', ['geometry-type'], ['literal', ['LineString', 'MultiLineString']]],
];

// colors from routes.addon.render.xml
const HIKING_NETWORK_COLORS = { iwn: '#d94545', nwn: '#0000ff', rwn: '#ff6600', lwn: '#cf00d7' };
const NODE_NETWORK_COLORS = {
    iwn: '#f84646',
    nwn: '#573ee2',
    rwn: '#e26f3e',
    lwn: '#5fe23e',
    icn: '#f84646',
    ncn: '#573ee2',
    rcn: '#e26f3e',
    lcn: '#5fe23e',
};
const CYCLE_NETWORK_COLORS = { icn: '#ff0000', ncn: '#ff4000', rcn: '#ff00ff', lcn: '#0000ff' };
const PISTE_COLORS = {
    novice: '#2e9e3e',
    easy: '#1e6fd9',
    intermediate: '#e02020',
    advanced: '#111111',
    expert: '#f57c00',
    freeride: '#e6b800',
    extreme: '#e6b800',
};
// default.render.xml: sacScaleColorT1..T6, caiScaleColor and their pathEffect
const SAC_STYLE = [
    ['hiking', '#000000'],
    ['mountain_hiking', '#e23cad'],
    ['demanding_mountain_hiking', '#e23cad', [3, 1]],
    ['alpine_hiking', '#6000ff'],
    ['demanding_alpine_hiking', '#6000ff', [3, 1]],
    ['difficult_alpine_hiking', '#6000ff', [1, 1.5]],
];
const CAI_STYLE = [
    ['t', '#e23cad'],
    ['e', '#e23cad', [6, 1]],
    ['ee', '#e23cad', [3, 1]],
    ['eea', '#e23cad', [1, 1.5]],
];
const MTB_SCALE_STYLE = [
    ['0', '#2e9e3e'],
    ['1', '#1e6fd9'],
    ['2', '#e02020'],
    ['3', '#111111'],
    ['4', '#f57c00'],
    ['5', '#8e24aa'],
    ['6', '#8e24aa'],
];
const IMBA_STYLE = [
    ['0', '#8bc34a'],
    ['1', '#2e9e3e'],
    ['2', '#1e6fd9'],
    ['3', '#111111'],
    ['4', '#e02020'],
];

const LINE_WIDTH = widthByZoom(0);
const CASING_WIDTH = widthByZoom(1.6);
const SCALE_LINE_WIDTH = ['interpolate', ['linear'], ['zoom'], 10, 0.8, 13, 1.6, 16, 3];

export function setMapRoutes(maplibreMap, routes = {}) {
    const state = { ...DEFAULT_ROUTES_STATE, ...routes };
    const style = maplibreMap.getStyle();
    style?.layers
        ?.filter((layer) => layer.id.startsWith(LAYER_PREFIX))
        .forEach((layer) => maplibreMap.removeLayer(layer.id));
    const beforeId = maplibreMap.getStyle()?.layers?.find((layer) => layer.type === 'symbol')?.id;
    getRouteLayers(state).forEach((layer) =>
        maplibreMap.addLayer(layer, layer.type === 'symbol' ? undefined : beforeId)
    );
}

export const ROUTE_SHIELDS_LAYER = `${LAYER_PREFIX}shields`;

// route shield under the cursor (box in canvas pixels), its feature has the route_id and the route tags
export function findRouteShield(maplibreMap, box) {
    if (!maplibreMap.getLayer(ROUTE_SHIELDS_LAYER)) {
        return null;
    }

    return maplibreMap.queryRenderedFeatures(box, { layers: [ROUTE_SHIELDS_LAYER] })[0] ?? null;
}

// tiles of the OsmAnd vector map, where the route geometry is read from
export function getRouteTileUrl(maplibreMap) {
    return maplibreMap.getSource(SOURCE)?.tiles?.[0] ?? null;
}

// combined OSMC shield: background + foreground(s) of the OsmAnd sprite, drawn when MapLibre asks for it
export function addRouteShieldImage(maplibreMap, id) {
    if (!id?.startsWith(SHIELD_IMAGE_PREFIX) || maplibreMap.hasImage(id)) {
        return;
    }
    const parts = id
        .slice(SHIELD_IMAGE_PREFIX.length)
        .split(':')
        .map((name) => name && maplibreMap.getImage(name))
        .filter((image) => image?.data);
    if (parts.length === 0) {
        maplibreMap.addImage(id, { width: 1, height: 1, data: new Uint8Array(4) });
        return;
    }
    const width = Math.max(...parts.map((image) => image.data.width));
    const height = Math.max(...parts.map((image) => image.data.height));
    const data = new Uint8ClampedArray(width * height * 4);
    parts.forEach((image) => drawOver(data, width, height, image.data));
    maplibreMap.addImage(id, { width, height, data }, { pixelRatio: parts[0].pixelRatio ?? 1 });
}

function getRouteLayers(state) {
    const relations = getRelationTypes(state);
    const layers = [...getScaleLayers(state)];
    relations.forEach(({ key, filter }) =>
        layers.push({
            id: `${LAYER_PREFIX}casing-${key}`,
            type: 'line',
            source: SOURCE,
            'source-layer': SOURCE_LAYER,
            filter,
            layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: { 'line-color': 'rgba(0, 0, 0, 0.3)', 'line-width': CASING_WIDTH },
        })
    );
    relations.forEach(({ key, filter, color }) =>
        layers.push({
            id: `${LAYER_PREFIX}${key}`,
            type: 'line',
            source: SOURCE,
            'source-layer': SOURCE_LAYER,
            filter,
            layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: { 'line-color': color, 'line-width': LINE_WIDTH, 'line-opacity': 0.85 },
        })
    );
    if (relations.length > 0) {
        layers.push({
            id: ROUTE_SHIELDS_LAYER,
            type: 'symbol',
            source: SOURCE,
            'source-layer': SOURCE_LAYER,
            minzoom: 12,
            filter: [
                'all',
                ['any', ...relations.map(({ filter }) => filter)],
                ['any', ['has', 'shield_bg'], ['has', 'shield_fg']],
            ],
            layout: {
                'symbol-placement': 'line',
                'symbol-spacing': 300,
                'icon-image': [
                    'concat',
                    SHIELD_IMAGE_PREFIX,
                    ['coalesce', ['get', 'shield_bg'], ''],
                    ':',
                    ['coalesce', ['get', 'shield_fg'], ''],
                    ':',
                    ['coalesce', ['get', 'shield_fg_2'], ''],
                ],
                'text-field': ['coalesce', ['get', 'shield_text'], ''],
                'text-font': ['Noto Sans Bold'],
                'text-size': 10,
            },
            paint: { 'text-color': ['to-color', ['coalesce', ['get', 'shield_textcolor'], ''], '#000000'] },
        });
    }

    return layers;
}

function getRelationTypes(state) {
    const types = [];
    const add = (enabled, key, condition, color) => {
        if (enabled) {
            types.push({ key, filter: ['all', ROUTE_RELATION, ...condition], color });
        }
    };
    const cycleNodes = state[ROUTE_ATTRS.CYCLE_NODE_NETWORK];
    add(
        state[ROUTE_ATTRS.CYCLE],
        'cycle',
        [
            ['==', ROUTE_TYPE, 'cycling'],
            ['!', ['in', ACTIVITY, ['literal', MTB_ACTIVITIES]]],
            ...(cycleNodes ? [['has', 'node_network']] : []),
        ],
        cycleNodes
            ? matchColor('node_network', NODE_NETWORK_COLORS, '#5fe23e')
            : matchColor('network', CYCLE_NETWORK_COLORS, '#0000ff')
    );
    add(state[ROUTE_ATTRS.MTB], 'mtb', [['in', ACTIVITY, ['literal', MTB_ACTIVITIES]]], '#7000ff');
    const hikingValue = state[ROUTE_ATTRS.HIKING_VALUE];
    add(
        state[ROUTE_ATTRS.HIKING],
        'hiking',
        [
            ['==', ROUTE_TYPE, 'foot'],
            ['!', ['in', ACTIVITY, ['literal', RUNNING_ACTIVITIES]]],
            ...(hikingValue === HIKING_NODES ? [['has', 'node_network']] : []),
        ],
        getHikingColor(hikingValue)
    );
    add(
        state[ROUTE_ATTRS.SKI],
        'ski',
        [['==', ROUTE_TYPE, 'winter_sport']],
        matchColor('piste:difficulty', PISTE_COLORS, '#1e6fd9')
    );
    add(state[ROUTE_ATTRS.HORSE], 'horse', [['==', ACTIVITY, 'horse_riding']], '#00ad88');
    add(state[ROUTE_ATTRS.WHITE_WATER], 'white-water', [['==', ROUTE_TYPE, 'water_sport']], '#1e88e5');
    add(state[ROUTE_ATTRS.DIRTBIKE], 'dirtbike', [['in', ACTIVITY, ['literal', DIRTBIKE_ACTIVITIES]]], '#8d5a2b');
    add(state[ROUTE_ATTRS.FITNESS], 'fitness', [['==', ACTIVITY, 'fitness']], '#3c8dc2');
    add(state[ROUTE_ATTRS.RUNNING], 'running', [['in', ACTIVITY, ['literal', RUNNING_ACTIVITIES]]], '#3c8dc2');

    return types;
}

// ways colored by their own difficulty tags (not relations)
function getScaleLayers(state) {
    const layers = [];
    const add = (key, filter, color, dash) =>
        layers.push({
            id: `${LAYER_PREFIX}${key}`,
            type: 'line',
            source: SOURCE,
            'source-layer': SOURCE_LAYER,
            minzoom: 10,
            filter: ['all', NO_ROUTE_ID, filter],
            layout: { 'line-cap': dash ? 'butt' : 'round' },
            paint: {
                'line-color': color,
                'line-width': SCALE_LINE_WIDTH,
                'line-opacity': 0.9,
                ...(dash ? { 'line-dasharray': dash } : {}),
            },
        });
    if (state[ROUTE_ATTRS.ALPINE]) {
        const sac = state[ROUTE_ATTRS.ALPINE_SCHEME] !== CAI_SCALE;
        const tag = sac ? 'sac_scale' : 'cai_scale';
        (sac ? SAC_STYLE : CAI_STYLE).forEach(([value, color, dash]) => {
            // cai_scale=eea:f, eea:pd ... are all via ferrata grades
            const filter =
                value === 'eea'
                    ? ['==', ['slice', ['coalesce', ['get', tag], ''], 0, 3], 'eea']
                    : ['==', ['get', tag], value];
            add(`alpine-${value}`, filter, color, dash);
        });
    }
    if (state[ROUTE_ATTRS.MTB]) {
        const imba = state[ROUTE_ATTRS.MTB_CLASSIFICATION] === MTB_IMBA;
        const tag = imba ? 'mtb:scale:imba' : 'mtb:scale';
        (imba ? IMBA_STYLE : MTB_SCALE_STYLE).forEach(([value, color]) =>
            add(`mtb-scale-${value}`, ['==', ['get', tag], value], color, [2, 1])
        );
    }
    if (state[ROUTE_ATTRS.SKI]) {
        add('pistes', ['has', 'piste:difficulty'], matchColor('piste:difficulty', PISTE_COLORS, '#1e6fd9'));
    }

    return layers;
}

function getHikingColor(value) {
    if (value === HIKING_SCOPE) {
        return matchColor('network', HIKING_NETWORK_COLORS, '#cf00d7');
    }
    if (value === HIKING_NODES) {
        return matchColor('node_network', NODE_NETWORK_COLORS, '#5fe23e');
    }

    // own route color (osmc:symbol waycolor or colour), else the network color
    return [
        'to-color',
        ['coalesce', ['get', 'osmc_waycolor'], ['get', 'colour'], ''],
        matchColor('network', HIKING_NETWORK_COLORS, '#cf00d7'),
    ];
}

function matchColor(tag, colors, fallback) {
    return ['match', ['coalesce', ['get', tag], ''], ...Object.entries(colors).flat(), fallback];
}

function widthByZoom(add) {
    return ['interpolate', ['linear'], ['zoom'], 6, 1 + add, 10, 2 + add, 13, 3.2 + add, 16, 6 + add];
}

function drawOver(dst, width, height, image) {
    const dx = Math.floor((width - image.width) / 2);
    const dy = Math.floor((height - image.height) / 2);
    for (let y = 0; y < image.height; y++) {
        for (let x = 0; x < image.width; x++) {
            const s = (y * image.width + x) * 4;
            const d = ((y + dy) * width + x + dx) * 4;
            const a = image.data[s + 3] / 255;
            const b = (dst[d + 3] / 255) * (1 - a);
            const out = a + b;
            for (let c = 0; c < 3; c++) {
                dst[d + c] = out ? (image.data[s + c] * a + dst[d + c] * b) / out : 0;
            }
            dst[d + 3] = out * 255;
        }
    }
}
