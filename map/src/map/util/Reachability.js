import L from 'leaflet';
import {
    PROFILE_BICYCLE,
    PROFILE_CAR,
    PROFILE_HORSEBACK_RIDING,
    PROFILE_MOPED,
    PROFILE_MOTORCYCLE,
    PROFILE_PEDESTRIAN,
    PROFILE_TRUCK,
} from '../../store/geoRouter/profileConstants';

export const MODE_WALK = 'WALK';
export const MODE_WALK_ROADS = 'WALK_ROADS';
export const MODE_WALK_TERRAIN = 'WALK_TERRAIN';
export const MODE_DRIVE = 'DRIVE';
export const MODE_GLIDE = 'GLIDE';

const WALK_MAX_MINUTES = 180;

export const DRIVE_MAX_MINUTES = {
    [PROFILE_CAR]: 60,
    [PROFILE_TRUCK]: 60,
    [PROFILE_MOTORCYCLE]: 60,
    [PROFILE_BICYCLE]: 90,
    [PROFILE_MOPED]: 90,
    [PROFILE_HORSEBACK_RIDING]: 180,
};

export const AIRCRAFT = {
    cessna: { name: 'web:reachability_aircraft_cessna', ratio: 9, airspeed: 33, margin: 150 },
    hang_glider: { name: 'web:reachability_aircraft_hang_glider', ratio: 14, airspeed: 13, margin: 50 },
    paraglider: { name: 'web:reachability_aircraft_paraglider', ratio: 8.5, airspeed: 10.5, margin: 50 },
};

export const DEFAULT_REACHABILITY_SETTINGS = {
    mode: MODE_WALK,
    walkMode: MODE_WALK,
    driveProfile: PROFILE_CAR,
    minutes: 60,
    aircraft: 'cessna',
    altitude: 3000,
    windSpeed: 0,
    windFrom: 0,
};

export const UNREACHED = 0xffff;
export const TIME_COLORS = ['#1b3a9e', '#4a55d6', '#8a4fd0', '#c2409f', '#e84f6a', '#f79a4b'];
export const HEIGHT_COLORS = ['#c84632', '#e88c46', '#f0cd6e', '#82b982', '#328782', '#195578'];
export const HEIGHT_LIMITS = [150, 300, 600, 1000, 1500];

const BORDER_COLOR = [20, 40, 60, 235];
const FILL_ALPHA = 140;
const LINE_ALPHA = 225;
const OUTSIDE = 255;

export const isGlide = (mode) => mode === MODE_GLIDE;

export const reachabilityMode = ({ mode, walkMode }) => (mode === MODE_WALK ? walkMode : mode);

export function reachabilityProfile(settings) {
    const mode = reachabilityMode(settings);
    if (mode === MODE_DRIVE) {
        return settings.driveProfile;
    }

    return mode === MODE_WALK || mode === MODE_WALK_ROADS ? PROFILE_PEDESTRIAN : null;
}

export const maxMinutes = ({ mode, driveProfile }) =>
    mode === MODE_DRIVE ? DRIVE_MAX_MINUTES[driveProfile] : WALK_MAX_MINUTES;

export async function decodeField(data) {
    const image = new Image();
    image.src = data.image;
    await image.decode();
    const { width, height } = image;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    context.drawImage(image, 0, 0);
    const rgba = context.getImageData(0, 0, width, height).data;
    const values = new Uint16Array(width * height);
    for (let i = 0; i < values.length; i++) {
        values[i] = (rgba[i * 4] << 8) | rgba[i * 4 + 1];
    }

    return { values, width, height, bounds: data.bounds, clipped: data.clipped, incomplete: data.incomplete };
}

export function paintField(canvas, field, settings) {
    const { values, width, height } = field;
    const colors = (isGlide(settings.mode) ? HEIGHT_COLORS : TIME_COLORS).map(toRgb);
    const classes = new Uint8Array(values.length);
    const classOf = classifier(settings);
    for (let i = 0; i < values.length; i++) {
        classes[i] = classOf(values[i]);
    }
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    const image = context.createImageData(width, height);
    for (let i = 0; i < classes.length; i++) {
        const own = classes[i];
        const right = i % width < width - 1 ? classes[i + 1] : own;
        const below = i + width < classes.length ? classes[i + width] : own;
        const isLine = own !== right || own !== below;
        if (isLine && (own === OUTSIDE || right === OUTSIDE || below === OUTSIDE)) {
            image.data.set(BORDER_COLOR, i * 4);
        } else if (own !== OUTSIDE) {
            image.data.set(colors[own], i * 4);
            image.data[i * 4 + 3] = isLine ? LINE_ALPHA : FILL_ALPHA;
        }
    }
    context.putImageData(image, 0, 0);
}

export function valueAt(field, latlng) {
    const crs = L.CRS.EPSG3857;
    const [southWest, northEast] = field.bounds.map((point) => crs.project(L.latLng(point)));
    const point = crs.project(latlng.wrap());
    const c = Math.floor(((point.x - southWest.x) / (northEast.x - southWest.x)) * field.width);
    const r = Math.floor(((northEast.y - point.y) / (northEast.y - southWest.y)) * field.height);

    return c >= 0 && r >= 0 && c < field.width && r < field.height ? field.values[r * field.width + c] : UNREACHED;
}

export function reachedArea(field, settings) {
    const crs = L.CRS.EPSG3857;
    const [southWest, northEast] = field.bounds.map((point) => crs.project(L.latLng(point)));
    const cell = (northEast.x - southWest.x) / field.width;
    const classOf = classifier(settings);
    let area = 0;
    for (let r = 0; r < field.height; r++) {
        let count = 0;
        for (let c = 0; c < field.width; c++) {
            count += classOf(field.values[r * field.width + c]) === OUTSIDE ? 0 : 1;
        }
        area += count * (cell / Math.cosh((northEast.y - (r + 0.5) * cell) / L.Projection.SphericalMercator.R)) ** 2;
    }

    return area;
}

function classifier({ mode, minutes }) {
    if (isGlide(mode)) {
        return (value) => {
            if (value === UNREACHED) {
                return OUTSIDE;
            }
            const index = HEIGHT_LIMITS.findIndex((limit) => value < limit);

            return index === -1 ? HEIGHT_LIMITS.length : index;
        };
    }
    const limit = minutes * 60;

    return (value) =>
        value > limit ? OUTSIDE : Math.min(TIME_COLORS.length - 1, Math.floor((value / limit) * TIME_COLORS.length));
}

function toRgb(hex) {
    return [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
}
