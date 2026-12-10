import React, { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import AppContext from '../../../context/AppContext';
import PointManager from '../../../manager/PointManager';
import ChangeLocationPanel from '../favorite/structure/ChangeLocationPanel';

// PROTOTYPE #3480: "Move Point" of a route point (iOS PlanRoutePointMenu .movePoint) in the
// Change location mode of web#2436: the point stays in the centre, the map moves under it,
// Apply puts the point at the centre (its legs are routed again, as after a marker drag)
export default function MovePointPanel() {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();

    const { pointId, start } = ctx.changeLocation;

    function close() {
        ctx.setChangeLocation(null);
    }

    function apply(center) {
        const index = ctx.selectedGpxFile?.points?.findIndex((p) => p.id === pointId) ?? -1;
        if (index !== -1) {
            PointManager.movePointTo(index, center, ctx);
        }
        close();
    }

    return (
        <ChangeLocationPanel
            title={t('web:move_point')}
            savedLatLon={{ lat: start.lat, lon: start.lng }}
            onApply={apply}
            onCancel={close}
        />
    );
}
