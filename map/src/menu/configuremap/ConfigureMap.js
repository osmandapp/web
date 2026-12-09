import React, { useState, useContext, useEffect, useRef } from 'react';
import {
    MenuItem,
    IconButton,
    Typography,
    ListItemText,
    ListItemIcon,
    AppBar,
    Toolbar,
    Tooltip,
    Box,
    Button,
    Paper,
} from '@mui/material';
import { Layers } from '@mui/icons-material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AppContext, { defaultConfigureMapStateValues, updateConfigureMapCache } from '../../context/AppContext';
import MapContext from '../../context/MapContext';
import RenderingSettingsDialog from '../navigation/RenderingSettingsDialog';
import headerStyles from '../trackfavmenu.module.css';
import IconBtn from '../../frame/components/btns/IconBtn';
import styles from '../configuremap/configuremap.module.css';
import { ReactComponent as StarIcon } from '../../assets/icons/ic_action_favorite.svg';
import { ReactComponent as ResetIcon } from '../../assets/icons/ic_action_reset_to_default_dark.svg';
import CloseIcon from '@mui/icons-material/Close';
import { ReactComponent as TracksIcon } from '../../assets/menu/ic_action_track.svg';
import { ReactComponent as PoiIcon } from '../../assets/icons/ic_action_info_outlined.svg';
import { ReactComponent as TerrainIcon } from '../../assets/icons/ic_action_terrain.svg';
import { ReactComponent as ContourLinesIcon } from '../../assets/icons/ic_plugin_srtm.svg';
import { ReactComponent as TransportStopIcon } from '../../assets/icons/ic_action_transport_stop.svg';
import cloneDeep from 'lodash-es/cloneDeep';
import EmptyLogin from '../../login/EmptyLogin';
import { useTranslation } from 'react-i18next';
import { closeHeader } from '../actions/HeaderHelper';
import { TRACK_VISIBLE_FLAG } from '../../manager/track/TracksManager';
import PoiCategoriesConfig from './PoiCategoriesConfig';
import capitalize from 'lodash-es/capitalize';
import TerrainConfig, { getCurrentColorScheme } from './TerrainConfig';
import ButtonMapsPlus from '../../frame/pro/ButtonMapsPlus';
import DividerWithMargin from '../../frame/components/dividers/DividerWithMargin';
import ConfigureMapCategory from './ConfigureMapCategory';
import itemStyles from '../../frame/components/items/items.module.css';
import MvtTweaks from './MvtTweaks';
import MapRoutesItems from './routes/MapRoutesItems';
import MapRoutesConfig from './routes/MapRoutesConfig';
import SimpleItemWithSwitch from '../../frame/components/items/SimpleItemWithSwitch';
import DefaultItem from '../../frame/components/items/DefaultItem';
import ActionsMenu from '../actions/ActionsMenu';
import LoginContext from '../../context/LoginContext';
import gStyles from '../gstylesmenu.module.css';
import {
    HEADER_SIZE,
    MAIN_URL_WITH_SLASH,
    MENU_IDS,
    VISIBLE_TRACKS_URL,
    liveHash,
    openPricingPage,
    PRICING_SOURCE_MAPS_PLUS,
} from '../../manager/GlobalManager';
import { useWindowSize } from '../../util/hooks/useWindowSize';
import VisibleTracks from '../visibletracks/VisibleTracks';
import { useLocation, useNavigate } from 'react-router-dom';
import { osmandTileURL } from '../../map/baseTileURL';
import { isMvtTileURL, isOsmAndTileURL, mvtOsmAndURL } from '../../map/layers/MvtLayerConfig';
import { FEATURE_CONTOUR_LINES, FEATURE_TERRAIN_VISUALIZATION } from '../../shop/features/FeaturesManager';
import { ACCOUNT_PLAN_FREE } from '../../manager/LoginManager';
import { toggleHybridUnderlayUrl, useHybridUnderlayUrl } from '../../map/layers/MvtHybridDemo';

const DEFAULT_MAP_STYLE_OPTIONS = [osmandTileURL, mvtOsmAndURL];

export default function ConfigureMap() {
    const ctx = useContext(AppContext);
    const mtx = useContext(MapContext);
    const ltx = useContext(LoginContext);

    const [, height] = useWindowSize();

    const navigate = useNavigate();
    const location = useLocation();

    const { t } = useTranslation();
    const [openSettings, setOpenSettings] = useState(false);
    const [openedTracks, setOpenedTracks] = useState(null);
    const [openPoiConfig, setOpenPoiConfig] = useState(false);
    const [openTerrainConfig, setOpenTerrainConfig] = useState(false);
    const [openRoutesAttr, setOpenRoutesAttr] = useState(null);
    const [openVisibleTracks, setOpenVisibleTracks] = useState(false);
    const [openMapStyleMenu, setOpenMapStyleMenu] = useState(false);
    const mapStyleAnchorRef = useRef(null);
    const hybridUnderlayUrl = useHybridUnderlayUrl();

    const handleSwitchChange = (key) => () => {
        const newConfigureMap = cloneDeep(ctx.configureMapState);
        newConfigureMap[key] = !ctx.configureMapState[key];
        updateConfigureMapCache(newConfigureMap);
        ctx.setConfigureMapState(newConfigureMap);
    };

    const openContourLinesPricing = () => openPricingPage(FEATURE_CONTOUR_LINES, PRICING_SOURCE_MAPS_PLUS);
    const openTerrainPricing = () => openPricingPage(FEATURE_TERRAIN_VISUALIZATION, PRICING_SOURCE_MAPS_PLUS);

    function setIconStyles(active) {
        let res = [];
        // disabled
        !active && res.push(styles.iconDisabled);
        // enabled
        active && res.push(styles.iconEnabled);

        return res.join(' ');
    }

    useEffect(() => {
        let savedVisible = JSON.parse(localStorage.getItem(TRACK_VISIBLE_FLAG));
        setOpenedTracks(savedVisible?.open?.length);
    }, [ctx.gpxFiles, ctx.visibleTracks]);

    useEffect(() => {
        if (ctx.configureMapState.terrain && ctx.configureMapState.terrain.key !== mtx.heightmap?.key) {
            mtx.setHeightmap(ctx.configureMapState.terrain);
        }
    }, [ctx.configureMapState.terrain]);

    function setDefaultConfigureMap() {
        const defaultConfigureMap = defaultConfigureMapStateValues;
        mtx.setTileURL(defaultConfigureMap.mapStyle.tileURL);
        ctx.setConfigureMapState({ ...defaultConfigureMap });
        updateConfigureMapCache(defaultConfigureMap);
    }

    const isMapsPlusLocked = ltx.accountPlan === ACCOUNT_PLAN_FREE;
    const mapStyleOptions = ctx.develFeatures ? Object.values(ctx.allTileURLs) : DEFAULT_MAP_STYLE_OPTIONS;
    const mapStyleKey = mapStyleOptions.some((item) => item.key === mtx.tileURL.key) ? mtx.tileURL.key : '';
    const mapStyleLabel = mapStyleOptions.find((item) => item.key === mapStyleKey)?.uiname ?? mtx.tileURL?.uiname ?? '';
    const hasRenderingSettings = Boolean(ctx.allTileURLs[mtx.tileURL.key]?.properties?.length);
    const isOsmAndVectorMap = isOsmAndTileURL(mtx.tileURL);

    function handleMapStyleSelect(selected) {
        if (!selected) {
            return;
        }

        mtx.setTileURL(selected);
        const newConfigureMap = cloneDeep(ctx.configureMapState);
        newConfigureMap.mapStyle = { tileURL: selected };
        updateConfigureMapCache(newConfigureMap);
        ctx.setConfigureMapState(newConfigureMap);
        setOpenMapStyleMenu(false);
    }

    function renderMapStyleSelect() {
        return (
            <>
                <MenuItem
                    id="se-configure-map-style"
                    ref={mapStyleAnchorRef}
                    className={styles.routeItem}
                    onClick={() => setOpenMapStyleMenu(true)}
                >
                    <ListItemIcon className={styles.iconEnabled}>
                        <Layers />
                    </ListItemIcon>
                    <ListItemText disableTypography>
                        <Typography noWrap>{t('map_widget_renderer')}</Typography>
                        <Typography variant="body2" className={itemStyles.addInfo} noWrap>
                            {mapStyleLabel}
                        </Typography>
                    </ListItemText>
                    <ExpandMoreIcon sx={{ color: 'var(--text-secondary)' }} />
                </MenuItem>
                <ActionsMenu
                    open={openMapStyleMenu}
                    setOpen={setOpenMapStyleMenu}
                    anchorEl={mapStyleAnchorRef}
                    actions={
                        <Paper>
                            {mapStyleOptions.map((item) => (
                                <MenuItem
                                    key={item.key}
                                    id={`se-configure-map-style-${item.key}`}
                                    selected={item.key === mapStyleKey}
                                    onClick={() => handleMapStyleSelect(item)}
                                >
                                    {item.uiname}
                                </MenuItem>
                            ))}
                        </Paper>
                    }
                />
            </>
        );
    }

    function renderContourLinesItem() {
        if (isMapsPlusLocked) {
            return (
                <DefaultItem
                    icon={<ContourLinesIcon />}
                    name={t('web:feature_contour_lines')}
                    className={styles.item}
                    onClick={openContourLinesPricing}
                    rightSlot={
                        <span onClick={(e) => e.stopPropagation()}>
                            <ButtonMapsPlus onClick={openContourLinesPricing} />
                        </span>
                    }
                />
            );
        }
        if (isOsmAndVectorMap) {
            return (
                <SimpleItemWithSwitch
                    icon={<ContourLinesIcon />}
                    text={t('web:feature_contour_lines')}
                    checked={ctx.configureMapState.showContourLines}
                    onChange={handleSwitchChange('showContourLines')}
                    id="se-configure-map-menu-contour-lines-switch"
                    className={styles.item}
                    iconClassName={setIconStyles(ctx.configureMapState.showContourLines)}
                />
            );
        }

        return (
            <DefaultItem
                icon={<ContourLinesIcon />}
                name={t('web:feature_contour_lines')}
                additionalInfo={t('web:available_with_vector_maps')}
                className={styles.item}
                onClick={() => handleMapStyleSelect(mvtOsmAndURL)}
            />
        );
    }

    const DEFAULT_CONFIGURE = () => {
        return (
            <>
                {!ltx.loginUser ? (
                    <EmptyLogin />
                ) : (
                    <>
                        {ltx.loginUser && (
                            <>
                                <ConfigureMapCategory id="show" title={t('shared_string_show')}>
                                    <MenuItem
                                        id="se-configure-map-menu-poi-categories"
                                        className={styles.item}
                                        onClick={() => {
                                            setOpenPoiConfig(true);
                                        }}
                                    >
                                        <ListItemIcon
                                            className={setIconStyles((ctx.configureMapState.pois?.length ?? 0) > 0)}
                                        >
                                            <PoiIcon />
                                        </ListItemIcon>
                                        <ListItemText>
                                            <div
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                }}
                                            >
                                                <Typography variant="inherit" noWrap>
                                                    {t('layer_poi')}
                                                </Typography>
                                                {(ctx.configureMapState.pois?.length ?? 0) > 0 && (
                                                    <Typography
                                                        variant="body2"
                                                        className={styles.poiCategoriesInfo}
                                                        noWrap
                                                    >
                                                        {ctx.configureMapState.pois?.length ?? 0}
                                                    </Typography>
                                                )}
                                            </div>
                                        </ListItemText>
                                    </MenuItem>
                                    <DividerWithMargin margin={'64px'} />
                                    <SimpleItemWithSwitch
                                        icon={<StarIcon />}
                                        text={t('shared_string_favorites')}
                                        checked={ctx.configureMapState.showFavorites}
                                        onChange={handleSwitchChange('showFavorites')}
                                        id="se-configure-map-menu-favorite-switch"
                                        className={styles.item}
                                        iconClassName={setIconStyles(ctx.configureMapState.showFavorites)}
                                    />
                                    <DividerWithMargin margin={'64px'} />
                                    <MenuItem
                                        id={'se-configure-map-visible-tracks'}
                                        className={styles.item}
                                        onClick={() => {
                                            setOpenVisibleTracks(true);
                                            navigate(MAIN_URL_WITH_SLASH + VISIBLE_TRACKS_URL + liveHash());
                                            ctx.setOpenVisibleMenu((prev) => ({
                                                ...prev,
                                                open: true,
                                                showConfig: true,
                                            }));
                                        }}
                                    >
                                        <ListItemIcon className={styles.iconEnabled}>
                                            <TracksIcon />
                                        </ListItemIcon>
                                        <ListItemText>
                                            <div
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                }}
                                            >
                                                <Typography variant="inherit" noWrap>
                                                    {t('shared_string_tracks')}
                                                </Typography>
                                                {openedTracks !== 0 && (
                                                    <Typography
                                                        variant="body2"
                                                        className={styles.poiCategoriesInfo}
                                                        noWrap
                                                    >
                                                        {openedTracks?.toString()}
                                                    </Typography>
                                                )}
                                            </div>
                                        </ListItemText>
                                    </MenuItem>
                                    <DividerWithMargin margin={'64px'} />
                                    <SimpleItemWithSwitch
                                        icon={<TransportStopIcon />}
                                        text={t('web:transport_stops_title')}
                                        checked={ctx.configureMapState.showTransportStops}
                                        onChange={handleSwitchChange('showTransportStops')}
                                        id="se-configure-map-menu-transport_stops"
                                        className={styles.item}
                                        iconClassName={setIconStyles(ctx.configureMapState.showTransportStops)}
                                    />
                                    <DividerWithMargin margin={'64px'} />
                                    {(isOsmAndVectorMap || !isMvtTileURL(mtx.tileURL)) && (
                                        <>
                                            {renderContourLinesItem()}
                                            <DividerWithMargin margin={'64px'} />
                                        </>
                                    )}
                                    <MenuItem
                                        className={styles.item}
                                        onClick={() => {
                                            if (!isMapsPlusLocked) {
                                                setOpenTerrainConfig(true);
                                            }
                                        }}
                                    >
                                        <ListItemIcon
                                            className={setIconStyles(
                                                ltx.hasMapsPlus() && ctx.configureMapState.terrain?.key
                                            )}
                                        >
                                            <TerrainIcon />
                                        </ListItemIcon>
                                        <ListItemText>
                                            <div
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                }}
                                            >
                                                <Typography variant="inherit" noWrap>
                                                    {t('shared_string_terrain')}
                                                </Typography>
                                                {isMapsPlusLocked ? (
                                                    <ButtonMapsPlus onClick={openTerrainPricing} />
                                                ) : (
                                                    <Typography
                                                        variant="body2"
                                                        className={styles.poiCategoriesInfo}
                                                        noWrap
                                                    >
                                                        {capitalize(getCurrentColorScheme(t, ctx))}
                                                    </Typography>
                                                )}
                                            </div>
                                        </ListItemText>
                                    </MenuItem>
                                </ConfigureMapCategory>
                                {isOsmAndVectorMap && <MapRoutesItems setOpenRoutesAttr={setOpenRoutesAttr} />}
                                <DividerWithMargin margin={'16px'} />
                                {/* as Android Configure map > Map rendering: map style first */}
                                <ConfigureMapCategory id="mapRendering" title={t('map_widget_map_rendering')}>
                                    {renderMapStyleSelect()}
                                    {ctx.develFeatures && (
                                        <>
                                            {hasRenderingSettings && (
                                                <Box sx={{ ml: 1, mr: 2, mt: 1 }}>
                                                    <Button
                                                        variant="outlined"
                                                        fullWidth
                                                        onClick={() => setOpenSettings(true)}
                                                    >
                                                        Rendering Props
                                                    </Button>
                                                </Box>
                                            )}
                                            <MvtTweaks />
                                            {isMvtTileURL(mtx.tileURL) && (
                                                <Box sx={{ ml: 1, mr: 2, mt: 1 }}>
                                                    <Button
                                                        variant="outlined"
                                                        fullWidth
                                                        onClick={toggleHybridUnderlayUrl}
                                                    >
                                                        {hybridUnderlayUrl
                                                            ? 'Deactivate hybrid layer'
                                                            : 'Activate hybrid MVT layer'}
                                                    </Button>
                                                </Box>
                                            )}
                                        </>
                                    )}
                                </ConfigureMapCategory>
                            </>
                        )}
                    </>
                )}
                {openSettings && <RenderingSettingsDialog setOpenSettings={setOpenSettings} />}
            </>
        );
    };

    if (openVisibleTracks) {
        return <VisibleTracks source={MENU_IDS.config} open={setOpenVisibleTracks} />;
    }

    return (
        <Box sx={{ height: `${height - HEADER_SIZE}px` }} className={gStyles.scrollMainBlock}>
            {openPoiConfig || openTerrainConfig || openRoutesAttr ? (
                <>
                    {openPoiConfig && <PoiCategoriesConfig setOpenPoiConfig={setOpenPoiConfig} />}
                    {openTerrainConfig && <TerrainConfig setOpenTerrainConfig={setOpenTerrainConfig} />}
                    {openRoutesAttr && <MapRoutesConfig attr={openRoutesAttr} setOpenRoutesAttr={setOpenRoutesAttr} />}
                </>
            ) : (
                <>
                    <AppBar position="static" className={headerStyles.appbar}>
                        <Toolbar className={headerStyles.toolbar}>
                            <IconBtn
                                id={'se-configure-map-menu-close'}
                                variant="contained"
                                type="button"
                                className={styles.closeIcon}
                                onClick={() => closeHeader({ ctx })}
                            >
                                <CloseIcon />
                            </IconBtn>
                            <Typography id="se-configure-map-menu-name" component="div" className={headerStyles.title}>
                                {t('configure_map')}
                            </Typography>
                            {ltx.loginUser && (
                                <Tooltip key={'reset'} title={t('reset_to_default')} arrow placement="bottom-end">
                                    <span>
                                        <IconButton
                                            id="se-reset"
                                            variant="contained"
                                            type="button"
                                            className={headerStyles.appBarIcon}
                                            onClick={setDefaultConfigureMap}
                                        >
                                            <ResetIcon />
                                        </IconButton>
                                    </span>
                                </Tooltip>
                            )}
                        </Toolbar>
                    </AppBar>
                    <Box className={gStyles.scrollActiveBlock}>{DEFAULT_CONFIGURE()}</Box>
                </>
            )}
        </Box>
    );
}
