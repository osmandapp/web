import React, { useContext } from 'react';
import { Paper } from '@mui/material';
import { useTranslation } from 'react-i18next';
import AppContext from '../../../context/AppContext';
import PointManager from '../../../manager/PointManager';
import TracksManager from '../../../manager/track/TracksManager';
import ActionsMenu from '../../../menu/actions/ActionsMenu';
import ActionsMenuItems from '../../../frame/components/other/ActionsMenuItems';
import styles from '../../../menu/trackfavmenu.module.css';

/**
 * PROTOTYPE #3480 route type dropdown, no Apply: a click changes the type at once.
 * menu = { anchor, current, next } - next: the type of the points to come (iOS "Continue with a different type")
 *      | { anchor, current, from, to } - the legs from..to (iOS "Change route type before/after", group row)
 */
export function applyRouteType(ctx, menu, key) {
    const geoProfile = ctx.trackRouter.getGeoProfile({ profile: key });
    if (menu.next) {
        ctx.trackRouter.onGeoProfile({ geoProfile });
        PointManager.changeProfile({ ctx, geoProfile, changeOne: true, changeAll: false });
    } else {
        PointManager.changeRangeProfile({ ctx, from: menu.from, to: menu.to, geoProfile });
    }
}

export default function RouteTypeMenu({ menu, onClose }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();
    const profiles = ctx.trackRouter?.listProfiles?.() ?? [];
    // iOS RouteTypeViewController order: Straight line, then the profiles
    const line = profiles.filter((p) => p.key === TracksManager.PROFILE_LINE);
    const rest = profiles.filter((p) => p.key !== TracksManager.PROFILE_LINE);
    const items = [...line, ...rest].map((p) => ({
        id: `se-route-type-${p.key}`,
        icon: p.icon,
        label: p.key === TracksManager.PROFILE_LINE ? t('plan_route_straight_line') : p.name,
        selected: p.key === menu.current,
        onClick: () => {
            onClose();
            applyRouteType(ctx, menu, p.key);
        },
    }));
    return (
        <ActionsMenu
            open={true}
            setOpen={(open) => !open && onClose()}
            anchorEl={menu.anchor}
            actions={
                <Paper id="se-route-type-menu" className={styles.actions}>
                    <ActionsMenuItems items={items} />
                </Paper>
            }
        />
    );
}
