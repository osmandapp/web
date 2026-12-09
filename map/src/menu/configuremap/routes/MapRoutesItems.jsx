import React, { useContext } from 'react';
import { Divider, ListItemIcon, ListItemText, MenuItem, Switch, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import cloneDeep from 'lodash-es/cloneDeep';
import AppContext, { updateConfigureMapCache } from '../../../context/AppContext';
import SimpleItemWithSwitch from '../../../frame/components/items/SimpleItemWithSwitch';
import DividerWithMargin from '../../../frame/components/dividers/DividerWithMargin';
import itemStyles from '../../../frame/components/items/items.module.css';
import styles from '../configuremap.module.css';
import ConfigureMapCategory from '../ConfigureMapCategory';
import { CAI_SCALE, DEFAULT_ROUTES_STATE, MTB_IMBA, ROUTE_ATTRS } from '../../../map/util/MvtRoutes';
import { ReactComponent as BicycleIcon } from '../../../assets/icons/ic_action_bicycle_dark.svg';
import { ReactComponent as MtbIcon } from '../../../assets/icons/ic_action_mountain_bike.svg';
import { ReactComponent as HikingIcon } from '../../../assets/icons/ic_action_trekking_dark.svg';
import { ReactComponent as SkiIcon } from '../../../assets/icons/ic_action_skiing.svg';
import { ReactComponent as HorseIcon } from '../../../assets/icons/ic_action_horse.svg';
import { ReactComponent as KayakIcon } from '../../../assets/icons/ic_action_kayak.svg';
import { ReactComponent as DirtbikeIcon } from '../../../assets/icons/ic_action_dirt_motorcycle.svg';
import { ReactComponent as FitnessIcon } from '../../../assets/icons/mx_sport_athletics.svg';
import { ReactComponent as RunningIcon } from '../../../assets/icons/mx_running.svg';

// same items and order as Android Configure map > Routes (RouteUtils.getRoutesAttrsNames)
export const ROUTE_TYPES = [
    { attr: ROUTE_ATTRS.CYCLE, name: 'rendering_attr_showCycleRoutes_name', icon: <BicycleIcon />, screen: true },
    { attr: ROUTE_ATTRS.MTB, name: 'rendering_attr_showMtbRoutes_name', icon: <MtbIcon />, screen: true },
    { attr: ROUTE_ATTRS.HIKING, name: 'rendering_attr_hikingRoutesOSMC_name', icon: <HikingIcon />, screen: true },
    { attr: ROUTE_ATTRS.ALPINE, name: 'rendering_attr_alpineHiking_name', icon: <HikingIcon />, screen: true },
    { attr: ROUTE_ATTRS.SKI, name: 'rendering_attr_pisteRoutes_name', icon: <SkiIcon />, screen: true },
    { attr: ROUTE_ATTRS.HORSE, name: 'rendering_attr_horseRoutes_name', icon: <HorseIcon /> },
    { attr: ROUTE_ATTRS.WHITE_WATER, name: 'rendering_attr_whiteWaterSports_name', icon: <KayakIcon /> },
    { attr: ROUTE_ATTRS.DIRTBIKE, name: 'rendering_attr_showDirtbikeTrails_name', icon: <DirtbikeIcon /> },
    { attr: ROUTE_ATTRS.FITNESS, name: 'rendering_attr_showFitnessTrails_name', icon: <FitnessIcon /> },
    { attr: ROUTE_ATTRS.RUNNING, name: 'rendering_attr_showRunningRoutes_name', icon: <RunningIcon /> },
];

export function getRoutesState(ctx) {
    return { ...DEFAULT_ROUTES_STATE, ...ctx.configureMapState.routes };
}

export function updateRoutesState(ctx, changes) {
    const newConfigureMap = cloneDeep(ctx.configureMapState);
    newConfigureMap.routes = { ...getRoutesState(ctx), ...changes };
    updateConfigureMapCache(newConfigureMap);
    ctx.setConfigureMapState(newConfigureMap);
}

export function getIconClassName(enabled) {
    return enabled ? styles.iconEnabled : styles.iconDisabled;
}

export default function MapRoutesItems({ setOpenRoutesAttr }) {
    const ctx = useContext(AppContext);

    const { t } = useTranslation();

    const routes = getRoutesState(ctx);
    const enabledCount = ROUTE_TYPES.filter(({ attr }) => routes[attr]).length;

    // as RouteLayersHelper.getRoutesTypeDescription
    function getDescription(attr) {
        if (!routes[attr]) {
            return t('shared_string_disabled');
        }
        if (attr === ROUTE_ATTRS.MTB) {
            return t(routes[ROUTE_ATTRS.MTB_CLASSIFICATION] === MTB_IMBA ? 'mtb_imba' : 'mtb_scale');
        }
        if (attr === ROUTE_ATTRS.ALPINE) {
            const scheme = routes[ROUTE_ATTRS.ALPINE_SCHEME] === CAI_SCALE ? 'caiScale' : 'sacScale';

            return `${t('shared_string_on')}, ${t(`rendering_value_${scheme}_name`)}`;
        }

        return t('shared_string_enabled');
    }

    return (
        <>
            <DividerWithMargin margin={'16px'} />
            {/* collapsed by default: the list is long */}
            <ConfigureMapCategory
                id="routes"
                title={t('rendering_category_routes')}
                value={enabledCount > 0 ? enabledCount : null}
                defaultExpanded={false}
            >
                {ROUTE_TYPES.map(({ attr, name, icon, screen }, index) => (
                    <React.Fragment key={attr}>
                        {index > 0 && <DividerWithMargin margin={'64px'} />}
                        {screen ? (
                            <MenuItem
                                id={`se-configure-map-routes-${attr}`}
                                className={styles.routeItem}
                                onClick={() => setOpenRoutesAttr(attr)}
                            >
                                <ListItemIcon className={getIconClassName(routes[attr])}>{icon}</ListItemIcon>
                                <ListItemText disableTypography>
                                    <Typography noWrap>{t(name)}</Typography>
                                    <Typography variant="body2" className={itemStyles.addInfo} noWrap>
                                        {getDescription(attr)}
                                    </Typography>
                                </ListItemText>
                                {/* the row opens the nested screen, the switch only toggles (as in Android) */}
                                <Divider orientation="vertical" flexItem className={styles.routeSwitchDivider} />
                                <Switch
                                    checked={routes[attr]}
                                    onClick={(e) => e.stopPropagation()}
                                    onChange={() => updateRoutesState(ctx, { [attr]: !routes[attr] })}
                                />
                            </MenuItem>
                        ) : (
                            <SimpleItemWithSwitch
                                icon={icon}
                                text={t(name)}
                                checked={routes[attr]}
                                onChange={() => updateRoutesState(ctx, { [attr]: !routes[attr] })}
                                id={`se-configure-map-routes-${attr}`}
                                className={styles.item}
                                iconClassName={getIconClassName(routes[attr])}
                            />
                        )}
                    </React.Fragment>
                ))}
            </ConfigureMapCategory>
        </>
    );
}
