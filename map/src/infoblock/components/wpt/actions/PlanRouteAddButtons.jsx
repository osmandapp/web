import React, { useContext } from 'react';
import { Box, Button } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { LatLng } from 'leaflet';
import AppContext from '../../../../context/AppContext';
import { ReactComponent as AddIcon } from '../../../../assets/icons/ic_action_add.svg';

// PROTOTYPE #3480: the card of a map object opened while a route is edited gets two actions below its buttons,
// as the iOS Plan route toolbar: "+ POI" (a waypoint here) and "+ Route" (a route point here).
// Strings: poi "POI", layer_route "Route" (iOS/Android).
export default function PlanRouteAddButtons({ wpt }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();

    const lat = Number(wpt?.latlon?.lat ?? wpt?.lat);
    const lon = Number(wpt?.latlon?.lon ?? wpt?.lon);
    if (!ctx.createTrack?.enable || Number.isNaN(lat) || Number.isNaN(lon)) {
        return null;
    }
    const latlng = new LatLng(lat, lon);

    function backToEditor() {
        ctx.setSelectedWpt(null);
        ctx.setSelectedWptId((prev) => (prev ? { ...prev, show: false } : prev));
    }

    function addWaypoint() {
        const poi = ctx.selectedWpt?.poi;
        backToEditor();
        // after InformationBlock closes the editor panel on the selection change, open the add dialog
        setTimeout(() =>
            ctx.setAddFavorite({
                location: latlng,
                name: wpt.name,
                address: wpt.address,
                trackPoi: poi,
                editTrack: true,
                openKey: Date.now(),
            })
        );
    }

    function addRoutePoint() {
        backToEditor();
        window.dispatchEvent(new CustomEvent('osmand-plan-route-add-point', { detail: { latlng } }));
    }

    const sx = { flex: 1, textTransform: 'none', fontSize: 16, fontWeight: 500, gap: 1 };
    return (
        <Box sx={{ display: 'flex', gap: 1, px: 2, pb: 2 }}>
            <Button id="se-plan-route-add-poi" variant="outlined" sx={sx} onClick={addWaypoint}>
                <AddIcon style={{ width: 20, height: 20, fill: 'currentColor' }} />
                {t('web:poi')}
            </Button>
            <Button id="se-plan-route-add-route" variant="outlined" sx={sx} onClick={addRoutePoint}>
                <AddIcon style={{ width: 20, height: 20, fill: 'currentColor' }} />
                {t('web:layer_route')}
            </Button>
        </Box>
    );
}
