import { Paper } from '@mui/material';
import React, { useContext, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import AppContext from '../../context/AppContext';
import { legProfile, profileRangeAfter, profileRangeBefore } from './tabs/routeGroups';
import { buildPointMenuItems } from './tabs/pointMenuItems';
import { findPointIndex } from '../../manager/track/TrackOperations';
import ActionsMenu from '../../menu/actions/ActionsMenu';
import ActionsMenuItems from '../../frame/components/other/ActionsMenuItems';
import styles from '../../menu/trackfavmenu.module.css';

// Right click on a route point on the map while the Route tab is not open (the Route tab shows
// the ⋮ menu of the row itself). PROTOTYPE #3480: the same items and look as that ⋮ menu.
export default function PointContextMenu({ anchorEl }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();

    const points = ctx.selectedGpxFile?.points ?? [];
    const pointInd = findPointIndex(points, ctx.pointContextMenu.pointId);
    const anchor = useMemo(() => ({ current: anchorEl }), [anchorEl]);

    function closeContextMenu() {
        ctx.setPointContextMenu({});
    }

    // dropdown of route types for the iOS before/after ranges
    function openRouteTypeMenu(range) {
        closeContextMenu();
        ctx.setTrackProfileManager({ menu: { anchor, ...range, current: legProfile(points, range.from) } });
    }

    if (pointInd === -1) {
        return null;
    }

    const items = buildPointMenuItems({
        ctx,
        t,
        points,
        index: pointInd,
        run: (fn) => () => {
            closeContextMenu();
            fn();
        },
        onProfileBefore: () => openRouteTypeMenu(profileRangeBefore(points, pointInd)),
        onProfileAfter: () => openRouteTypeMenu(profileRangeAfter(points, pointInd)),
    });

    return (
        <ActionsMenu
            open={true}
            setOpen={(open) => !open && closeContextMenu()}
            anchorEl={anchor}
            actions={
                <Paper id="se-point-context-menu" className={styles.actions}>
                    <ActionsMenuItems items={items} />
                </Paper>
            }
        />
    );
}
