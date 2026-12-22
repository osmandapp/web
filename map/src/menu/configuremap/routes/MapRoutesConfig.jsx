import React, { useContext } from 'react';
import {
    AppBar,
    Box,
    ListItemText,
    MenuItem,
    ToggleButton,
    ToggleButtonGroup,
    Toolbar,
    Typography,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import AppContext from '../../../context/AppContext';
import headerStyles from '../../trackfavmenu.module.css';
import gStyles from '../../gstylesmenu.module.css';
import styles from '../configuremap.module.css';
import itemStyles from '../../../frame/components/items/items.module.css';
import IconBtn from '../../../frame/components/btns/IconBtn';
import SimpleItemWithSwitch from '../../../frame/components/items/SimpleItemWithSwitch';
import SmallRadio from '../../../frame/components/items/SmallRadio';
import ThickDivider from '../../../frame/components/dividers/ThickDivider';
import DividerWithMargin from '../../../frame/components/dividers/DividerWithMargin';
import { ReactComponent as BackIcon } from '../../../assets/icons/ic_arrow_back.svg';
import {
    CAI_SCALE,
    HIKING_NODES,
    HIKING_OSMC,
    HIKING_SCOPE,
    MTB_IMBA,
    MTB_SCALE,
    ROUTE_ATTRS,
    SAC_SCALE,
} from '../../../map/util/MvtRoutes';
import { getIconClassName, getRoutesState, ROUTE_TYPES, updateRoutesState } from './MapRoutesItems';

const CYCLE_ROUTE = 'route';
const CYCLE_NODE_NETWORKS = 'nodeNetworks';

// screens of Android MapRoutesFragment: main switch on top, settings cards below while enabled
export default function MapRoutesConfig({ attr, setOpenRoutesAttr }) {
    const ctx = useContext(AppContext);

    const { t } = useTranslation();

    const routes = getRoutesState(ctx);
    const type = ROUTE_TYPES.find((item) => item.attr === attr);
    const enabled = routes[attr];

    const update = (changes) => updateRoutesState(ctx, changes);

    function renderCycleCard() {
        const value = routes[ROUTE_ATTRS.CYCLE_NODE_NETWORK] ? CYCLE_NODE_NETWORKS : CYCLE_ROUTE;

        return (
            <ColorByCard
                value={value}
                options={[
                    [CYCLE_ROUTE, t('layer_route')],
                    [CYCLE_NODE_NETWORKS, t('rendering_value_walkingRoutesOSMCNodes_name')],
                ]}
                description={t(
                    value === CYCLE_NODE_NETWORKS
                        ? 'rendering_value_walkingRoutesOSMCNodes_description'
                        : 'walking_route_osmc_description'
                )}
                onChange={(selected) => update({ [ROUTE_ATTRS.CYCLE_NODE_NETWORK]: selected === CYCLE_NODE_NETWORKS })}
            />
        );
    }

    function renderHikingCard() {
        const value = routes[ROUTE_ATTRS.HIKING_VALUE];

        return (
            <ColorByCard
                value={value}
                options={[HIKING_OSMC, HIKING_SCOPE, HIKING_NODES].map((option) => [
                    option,
                    t(`rendering_value_${option}_name`),
                ])}
                description={t(`rendering_value_${value}_description`)}
                onChange={(selected) => update({ [ROUTE_ATTRS.HIKING_VALUE]: selected })}
            />
        );
    }

    function renderMtbCard() {
        return (
            <Box>
                <Box className={styles.routesCard}>
                    <Typography className={styles.routesCardTitle}>{t('mtb_segment_classification')}</Typography>
                </Box>
                <RadioItem
                    title={t('mtb_scale')}
                    checked={routes[ROUTE_ATTRS.MTB_CLASSIFICATION] === MTB_SCALE}
                    onSelect={() => update({ [ROUTE_ATTRS.MTB_CLASSIFICATION]: MTB_SCALE })}
                />
                <DividerWithMargin margin={'16px'} />
                <RadioItem
                    title={t('mtb_imba')}
                    description={t('mtb_imba_full')}
                    checked={routes[ROUTE_ATTRS.MTB_CLASSIFICATION] === MTB_IMBA}
                    onSelect={() => update({ [ROUTE_ATTRS.MTB_CLASSIFICATION]: MTB_IMBA })}
                />
            </Box>
        );
    }

    function renderAlpineCard() {
        return (
            <Box>
                <Box className={styles.routesCard}>
                    <Typography className={styles.routesDescription}>
                        {t('rendering_attr_alpineHiking_description')}
                    </Typography>
                </Box>
                {[SAC_SCALE, CAI_SCALE].map((scheme, index) => (
                    <React.Fragment key={scheme}>
                        {index > 0 && <DividerWithMargin margin={'16px'} />}
                        <RadioItem
                            title={t(`rendering_value_${scheme}_name`)}
                            description={t(`rendering_value_${scheme}_description`)}
                            checked={routes[ROUTE_ATTRS.ALPINE_SCHEME] === scheme}
                            onSelect={() => update({ [ROUTE_ATTRS.ALPINE_SCHEME]: scheme })}
                        />
                    </React.Fragment>
                ))}
            </Box>
        );
    }

    const cards = {
        [ROUTE_ATTRS.CYCLE]: renderCycleCard,
        [ROUTE_ATTRS.HIKING]: renderHikingCard,
        [ROUTE_ATTRS.MTB]: renderMtbCard,
        [ROUTE_ATTRS.ALPINE]: renderAlpineCard,
    };

    return (
        <Box className={gStyles.scrollMainBlock}>
            <AppBar position="static" className={headerStyles.appbar}>
                <Toolbar className={headerStyles.toolbar}>
                    <IconBtn
                        id="se-configure-map-routes-back"
                        variant="contained"
                        className={styles.closeIcon}
                        onClick={() => setOpenRoutesAttr(null)}
                    >
                        <BackIcon />
                    </IconBtn>
                    <Typography component="div" className={headerStyles.title}>
                        {t(type?.name)}
                    </Typography>
                </Toolbar>
            </AppBar>
            <Box className={gStyles.scrollActiveBlock}>
                <SimpleItemWithSwitch
                    icon={type?.icon}
                    text={t(enabled ? 'shared_string_enabled' : 'shared_string_disabled')}
                    checked={enabled}
                    onChange={() => update({ [attr]: !enabled })}
                    id="se-configure-map-routes-switch"
                    className={styles.item}
                    iconClassName={getIconClassName(enabled)}
                />
                {enabled && cards[attr] && (
                    <>
                        <ThickDivider />
                        {cards[attr]()}
                    </>
                )}
            </Box>
        </Box>
    );
}

function ColorByCard({ value, options, description, onChange }) {
    const { t } = useTranslation();

    return (
        <Box className={styles.routesCard}>
            <Typography className={styles.routesCardTitle}>{t('routes_color_by_type')}</Typography>
            <ToggleButtonGroup
                fullWidth
                size="small"
                exclusive
                className={styles.routesToggleGroup}
                value={value}
                onChange={(event, selected) => {
                    if (selected) {
                        onChange(selected);
                    }
                }}
            >
                {options.map(([key, name]) => (
                    <ToggleButton key={key} value={key}>
                        {name}
                    </ToggleButton>
                ))}
            </ToggleButtonGroup>
            <Typography className={styles.routesDescription}>{description}</Typography>
        </Box>
    );
}

function RadioItem({ title, description, checked, onSelect }) {
    return (
        <MenuItem className={styles.routesRadioItem} onClick={onSelect}>
            <ListItemText disableTypography>
                <Typography>{title}</Typography>
                {description && (
                    <Typography variant="body2" className={itemStyles.addInfo}>
                        {description}
                    </Typography>
                )}
            </ListItemText>
            <SmallRadio checked={checked} onChange={onSelect} />
        </MenuItem>
    );
}
