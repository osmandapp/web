import { VectorTile } from '@mapbox/vector-tile';
import Pbf from 'pbf';
import TracksManager from '../../manager/track/TracksManager';

// Builds a track of an OSM route (route relation of the OBF) from the OsmAnd vector tiles:
// every tile keeps the route ways with route_id, so the route is collected tile by tile,
// cut at the tile edges and stitched back into track segments.

const SOURCE_LAYER = 'osmand';
const MAX_TILES = 150;
// ends of one way cut by two neighbor tiles differ by the tile simplification: ~15-30 m at z12
const JOIN_TOLERANCE_M_Z12 = 50;

let lastRequest = 0;

// zoom with enough detail and few tiles for the route length (km, MVT "distance" tag);
// the tiles of the route are also the tiles of the map, so mostly they are cached already
export function getRouteTrackZoom(distanceKm) {
    const distance = Number(distanceKm) || 0;
    if (distance > 400) {
        return 10;
    }

    return distance > 150 ? 11 : 12;
}

export async function loadRouteTrack({ tileUrl, routeId, latlng, properties }) {
    const request = ++lastRequest;
    const zoom = getRouteTrackZoom(properties.distance);
    const pieces = await collectRoutePieces(tileUrl, routeId, zoom, lngLatToTile(latlng.lng, latlng.lat, zoom));
    if (request !== lastRequest || pieces.length === 0) {
        return null;
    }
    const segments = stitchPieces(pieces, JOIN_TOLERANCE_M_Z12 * 2 ** (12 - zoom));
    const name = getRouteName(properties);
    const gpx = createGpx(name, properties.route_activity_type, segments);
    const fileName = `${name.replace(/[\\/:*?"<>|]/g, '_')}.gpx`;
    const track = await TracksManager.getTrackData(new File([gpx], fileName, { type: 'text/plain' }));

    return request === lastRequest ? track : null;
}

export function getRouteName(properties) {
    return properties?.name || properties?.['piste:name'] || properties?.ref || properties?.shield_text || 'Route';
}

async function collectRoutePieces(tileUrl, routeId, zoom, startTile) {
    const n = 2 ** zoom;
    const visited = new Set();
    let queue = [startTile];
    const pieces = [];
    while (queue.length > 0 && visited.size < MAX_TILES) {
        const wave = queue.filter(({ x, y }) => !visited.has(`${x}/${y}`)).slice(0, MAX_TILES - visited.size);
        wave.forEach(({ x, y }) => visited.add(`${x}/${y}`));
        const results = await Promise.all(wave.map((tile) => readTile(tileUrl, zoom, tile, routeId)));
        queue = [];
        results.forEach(({ tilePieces, neighbors }) => {
            pieces.push(...tilePieces);
            neighbors.filter(({ y }) => y >= 0 && y < n).forEach(({ x, y }) => queue.push({ x: (x + n) % n, y }));
        });
    }

    return pieces;
}

async function readTile(tileUrl, zoom, { x, y }, routeId) {
    const empty = { tilePieces: [], neighbors: [] };
    const url = tileUrl.replace('{z}', zoom).replace('{x}', x).replace('{y}', y);
    let layer;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            return empty;
        }
        layer = new VectorTile(new Pbf(await response.arrayBuffer())).layers[SOURCE_LAYER];
    } catch {
        return empty;
    }
    if (!layer) {
        return empty;
    }
    const extent = layer.extent;
    const tilePieces = [];
    const sides = new Set();
    for (let i = 0; i < layer.length; i++) {
        const feature = layer.feature(i);
        if (feature.properties.route_id !== routeId || feature.type !== 2) {
            continue;
        }
        feature.loadGeometry().forEach((line) => {
            line.forEach(({ x: px, y: py }) => {
                // the route goes on into the neighbor tile (geometry in the tile buffer)
                const dx = px < 0 ? -1 : px > extent ? 1 : 0;
                const dy = py < 0 ? -1 : py > extent ? 1 : 0;
                if (dx || dy) {
                    sides.add(`${dx},${dy}`);
                }
            });
            clipLine(line, extent).forEach((piece) =>
                tilePieces.push(piece.map((p) => tilePointToLngLat(p, x, y, zoom, extent)))
            );
        });
    }
    const neighbors = [...sides].map((side) => {
        const [dx, dy] = side.split(',').map(Number);
        return { x: x + dx, y: y + dy };
    });

    return { tilePieces, neighbors };
}

// Liang-Barsky clipping of a polyline to the tile square [0, extent]
function clipLine(line, extent) {
    const pieces = [];
    let current = null;
    for (let i = 1; i < line.length; i++) {
        const clipped = clipSegment(line[i - 1], line[i], extent);
        if (!clipped) {
            current = null;
            continue;
        }
        const [a, b] = clipped;
        if (!current) {
            current = [a];
            pieces.push(current);
        }
        current.push(b);
        if (b.x !== line[i].x || b.y !== line[i].y) {
            current = null;
        }
    }

    return pieces.filter((piece) => piece.length > 1);
}

function clipSegment(p0, p1, extent) {
    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    let t0 = 0;
    let t1 = 1;
    const edges = [
        [-dx, p0.x],
        [dx, extent - p0.x],
        [-dy, p0.y],
        [dy, extent - p0.y],
    ];
    for (const [p, q] of edges) {
        if (p === 0) {
            if (q < 0) {
                return null;
            }
        } else {
            const r = q / p;
            if (p < 0) {
                t0 = Math.max(t0, r);
            } else {
                t1 = Math.min(t1, r);
            }
        }
    }
    if (t0 > t1) {
        return null;
    }
    const at = (t) => ({ x: p0.x + t * dx, y: p0.y + t * dy });

    return [t0 === 0 ? p0 : at(t0), t1 === 1 ? p1 : at(t1)];
}

// join pieces into the longest lines, end to the nearest end, reversing pieces when needed;
// the gaps of the route relation (> tolerance) stay as separate segments
function stitchPieces(pieces, toleranceM) {
    const unique = new Map();
    pieces.forEach((piece) => {
        const key = piece.map(([lng, lat]) => `${lng.toFixed(6)},${lat.toFixed(6)}`).join(';');
        const reversedKey = key.split(';').reverse().join(';');
        if (!unique.has(key) && !unique.has(reversedKey)) {
            unique.set(key, piece);
        }
    });
    const remaining = [...unique.values()].sort((a, b) => b.length - a.length);
    const segments = [];
    while (remaining.length > 0) {
        let line = remaining.shift();
        let best = findNearestPiece(line, remaining);
        while (best && best.distance <= toleranceM) {
            line = joinLines(line, remaining[best.index], best.join);
            remaining.splice(best.index, 1);
            best = findNearestPiece(line, remaining);
        }
        segments.push(line);
    }

    return segments;
}

// join: which ends meet - line end to piece start / end, line start to piece end / start
function findNearestPiece(line, pieces) {
    let best = null;
    pieces.forEach((piece, index) => {
        [
            ['endStart', line.at(-1), piece[0]],
            ['endEnd', line.at(-1), piece.at(-1)],
            ['startEnd', line[0], piece.at(-1)],
            ['startStart', line[0], piece[0]],
        ].forEach(([join, a, b]) => {
            const distance = getDistanceM(a, b);
            if (!best || distance < best.distance) {
                best = { index, join, distance };
            }
        });
    });

    return best;
}

function joinLines(line, piece, join) {
    const reversed = [...piece].reverse();
    switch (join) {
        case 'endStart':
            return [...line, ...dropFirstIfSame(line.at(-1), piece)];
        case 'endEnd':
            return [...line, ...dropFirstIfSame(line.at(-1), reversed)];
        case 'startEnd':
            return [...dropFirstIfSame(line[0], reversed).reverse(), ...line];
        default:
            return [...dropFirstIfSame(line[0], piece).reverse(), ...line];
    }
}

function dropFirstIfSame(point, piece) {
    return getDistanceM(point, piece[0]) < 1 ? piece.slice(1) : piece;
}

function getDistanceM([lng1, lat1], [lng2, lat2]) {
    const dx = (lng2 - lng1) * Math.cos((lat1 * Math.PI) / 180) * 111320;
    const dy = (lat2 - lat1) * 110570;

    return Math.hypot(dx, dy);
}

function createGpx(name, activity, segments) {
    const trksegs = segments
        .map(
            (segment) =>
                `<trkseg>${segment.map(([lng, lat]) => `<trkpt lat="${lat.toFixed(7)}" lon="${lng.toFixed(7)}"/>`).join('')}</trkseg>`
        )
        .join('');
    const type = activity ? `<type>${escapeXml(activity)}</type>` : '';

    return (
        '<?xml version="1.0" encoding="UTF-8"?>' +
        '<gpx version="1.1" creator="OsmAnd Web" xmlns="http://www.topografix.com/GPX/1/1">' +
        `<metadata><name>${escapeXml(name)}</name></metadata>` +
        `<trk><name>${escapeXml(name)}</name>${type}${trksegs}</trk></gpx>`
    );
}

function escapeXml(value) {
    return String(value).replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

function lngLatToTile(lng, lat, zoom) {
    const n = 2 ** zoom;
    const sin = Math.sin((lat * Math.PI) / 180);

    return {
        x: Math.floor(((lng + 180) / 360) * n),
        y: Math.floor((0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * n),
    };
}

function tilePointToLngLat({ x, y }, tileX, tileY, zoom, extent) {
    const n = 2 ** zoom;
    const lng = ((tileX + x / extent) / n) * 360 - 180;
    const lat = (Math.atan(Math.sinh(Math.PI * (1 - (2 * (tileY + y / extent)) / n))) * 180) / Math.PI;

    return [lng, lat];
}
