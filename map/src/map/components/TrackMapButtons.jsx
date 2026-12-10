import React, { useContext, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import { IconButton, Paper, Tooltip } from '@mui/material';
import { ShowChart } from '@mui/icons-material';
import { ReactComponent as CenterOnTrackIcon } from '../../assets/icons/ic_action_center_on_track.svg';
import { useTranslation } from 'react-i18next';
import AppContext, { OBJECT_TYPE_CLOUD_TRACK, OBJECT_TYPE_LOCAL_TRACK } from '../../context/AppContext';
import MapContext from '../../context/MapContext';
import { getAllPoints } from '../../manager/track/TracksManager';
import { MAP_VIEW_ZOOM_FIT, pushMapView } from '../util/MapManager';
import { useWindowSize } from '../../util/hooks/useWindowSize';
import { useRouteZoom } from '../../graph/mapGraph/routeCursor';

// PROTOTYPE #3479/#3480: two map buttons at the bottom left while a track is open (desktop):
// the whole route on the map (Android/iOS ic_action_center_on_track), and the track graph under the map shown / hidden.
export default function TrackMapButtons({ left }) {
    const ctx = useContext(AppContext);
    const mtx = useContext(MapContext);
    const map = useMap();
    const { t } = useTranslation();
    const [, , mobile] = useWindowSize();
    // a click here must not reach the map (the route editor adds a point on a map click)
    const ref = useRef(null);
    useEffect(() => {
        if (ref.current) {
            L.DomEvent.disableClickPropagation(ref.current);
            L.DomEvent.disableScrollPropagation(ref.current);
        }
    });

    // "Analyze on map" of a segment (Track tab): show its points
    const fitRef = useRef(null);
    useRouteZoom((request) => fitRef.current?.(request?.latlngs));

    const track = ctx.selectedGpxFile;
    const trackOpen =
        [OBJECT_TYPE_CLOUD_TRACK, OBJECT_TYPE_LOCAL_TRACK].includes(ctx.currentObjectType) &&
        (track?.points?.length > 1 || track?.tracks?.some((tr) => tr.points?.length > 1));
    if (mobile || !trackOpen) {
        return null;
    }

    function overview() {
        const latlngs = [];
        (track.points ? [track.points] : track.tracks.map((tr) => tr.points)).forEach((points) =>
            getAllPoints(points ?? []).forEach((p) => p.lat != null && latlngs.push([p.lat, p.lng ?? p.lon]))
        );
        fit(latlngs);
    }

    fitRef.current = fit;
    function fit(latlngs) {
        if (latlngs?.length > 0) {
            // the menu on the left and the graph below cover the map
            pushMapView({ map, mtx, key: MAP_VIEW_ZOOM_FIT, once: true });
            map.fitBounds(L.latLngBounds(latlngs), {
                paddingTopLeft: [(parseFloat(left) || 0) + 40, 60],
                paddingBottomRight: [60, (ctx.globalGraph?.show ? ctx.globalGraph.size : 0) + 60],
            });
        }
    }

    const graphShown = !ctx.trackGraphHidden;
    const bottom = (ctx.globalGraph?.show ? ctx.globalGraph.size : 0) + 52;
    const button = { width: 40, height: 40 };

    return createPortal(
        <div
            id="se-track-map-buttons"
            ref={ref}
            style={{ position: 'absolute', left, bottom, zIndex: 1000, display: 'flex', gap: 8 }}
        >
            <Paper sx={{ borderRadius: '20px' }}>
                <Tooltip title={t('shared_string_overview')} placement="top" arrow>
                    <IconButton id="se-track-map-overview" sx={button} onClick={overview}>
                        <CenterOnTrackIcon style={{ width: 24, height: 24, fill: 'var(--text-secondary, #727272)' }} />
                    </IconButton>
                </Tooltip>
            </Paper>
            <Paper sx={{ borderRadius: '20px' }}>
                <Tooltip title={t('web:shared_string_graph')} placement="top" arrow>
                    <IconButton
                        id="se-track-map-graph"
                        sx={{ ...button, color: graphShown ? 'var(--selected-color)' : undefined }}
                        onClick={() => ctx.setTrackGraphHidden(graphShown)}
                    >
                        <ShowChart />
                    </IconButton>
                </Tooltip>
            </Paper>
        </div>,
        map.getContainer()
    );
}
