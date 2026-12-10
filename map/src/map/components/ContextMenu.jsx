import React, { useContext, useEffect, useState, useRef } from 'react';
import AppContext, { OBJECT_TRACK_ANALYZER, OBJECT_TYPE_NAVIGATION_ALONE } from '../../context/AppContext';
import { openLoginMenu } from '../../manager/LoginManager';
import MapContext from '../../context/MapContext';
import { useMap } from 'react-leaflet';
import { useLocation, useNavigate } from 'react-router-dom';
import TracksManager from '../../manager/track/TracksManager';
import { apiGet } from '../../util/HttpApi';
import { confirm } from '../../dialogs/GlobalConfirmationDialog';
import { ROUTE_POINTS_START, ROUTE_POINTS_FINISH } from '../../store/geoRouter/profileConstants';
import styles from '../map.module.css';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { Box, Divider, ClickAwayListener, Popover } from '@mui/material';
import { ReactComponent as MyLocationIcon } from '../../assets/icons/ic_action_my_location.svg';
import { ReactComponent as WeatherIcon } from '../../assets/icons/ic_action_umbrella.svg';
import { ReactComponent as PlanRouteIcon } from '../../assets/menu/ic_action_plan_route.svg';
import { ReactComponent as FavoriteAddIcon } from '../../assets/icons/ic_action_favorite_add.svg';
import { ReactComponent as RouteFromIcon } from '../../assets/icons/ic_action_route_direction_from_here.svg';
import { ReactComponent as RouteToIcon } from '../../assets/icons/ic_action_route_direction_here.svg';
import { ReactComponent as RouteViaIcon } from '../../assets/icons/ic_action_route_intermediate.svg';
import { ReactComponent as CoordinatesIcon } from '../../assets/icons/ic_action_coordinates_location.svg';
import { ReactComponent as AddPinIcon } from '../../assets/icons/ic_show_on_map_outlined.svg';
import { ReactComponent as ShowRegionsIcon } from '../../assets/icons/ic_action_world_globe.svg';
import { ReactComponent as DownloadIcon } from '../../assets/icons/ic_action_gsave_dark.svg';
import { ReactComponent as CopyIcon } from '../../assets/icons/ic_action_copy.svg';
import { useTranslation } from 'react-i18next';
import { GLOBAL_GRAPH_HEIGHT_SIZE, MENU_IDS, POI_URL } from '../../manager/GlobalManager';
import LoginContext from '../../context/LoginContext';
import { isMvtTileURL } from '../layers/MvtLayerConfig';
import { getMvtTileDownloads } from '../layers/MvtLayer';

export default function ContextMenu({ setGeocodingData, setRegionData }) {
    const ctx = useContext(AppContext);
    const mtx = useContext(MapContext);
    const ltx = useContext(LoginContext);

    const map = useMap();
    const navigate = useNavigate();
    const location = useLocation();

    const { t } = useTranslation();

    const [menuPosition, setMenuPosition] = useState(null);
    const [clickLatLng, setClickLatLng] = useState(null);
    const anchorEl = useRef(document.createElement('div'));
    const [open, setOpen] = useState(false);

    const handleContextMenu = (event) => {
        event.originalEvent.preventDefault();
        setMenuPosition({
            mouseX: event.originalEvent.clientX + 5,
            mouseY: event.originalEvent.clientY + 5 - (ctx.globalGraph?.show ? `${GLOBAL_GRAPH_HEIGHT_SIZE}px` : 0),
        });
        setClickLatLng(map.wrapLatLng(event.latlng));
        setOpen(true);
        ctx.setOpenContextMenu(true);
    };

    const handleClose = () => {
        setOpen(false);
        setClickLatLng(null);
        ctx.setOpenContextMenu(false);
    };

    const handleMenuItemClick = (callback) => {
        const latlng = clickLatLng;
        handleClose();
        if (ctx.exitGuards.wptEdit) {
            ctx.exitGuards.wptEdit.guard(() => callback(latlng));
        } else {
            callback(latlng);
        }
    };

    const openLogin = () => {
        openLoginMenu({ ctx, ltx, navigate, location });
    };

    const routeObject = ctx.routeObject;
    const startPoint = routeObject.getOption(ROUTE_POINTS_START);
    const finishPoint = routeObject.getOption(ROUTE_POINTS_FINISH);

    function navigateSetStartOrFinish({ latlng, target }) {
        confirm({
            ctx,
            text: 'Modify previous Navigation?',
            callback: () => {
                routeObject.setOption(target, latlng);
            },
            skip: !routeObject.getOption(ROUTE_POINTS_START) || !routeObject.getOption(ROUTE_POINTS_FINISH),
        });
    }

    useEffect(() => {
        if (map) {
            map.on('contextmenu', handleContextMenu);
        }
        return () => {
            if (map) {
                map.off('contextmenu', handleContextMenu);
            }
        };
    }, [map]);

    const whereAmI = async (latlng) => {
        setGeocodingData(null);
        const params = `lat=${latlng.lat.toFixed(6)}&lon=${latlng.lng.toFixed(6)}`;
        const response = await apiGet(`${process.env.REACT_APP_ROUTING_API_SITE}/routing/geocoding?${params}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        });
        if (response.ok) {
            let data = await response.json();
            let props = {};
            if (data.features.length > 0) {
                props = data.features[0]?.properties;
            }
            setGeocodingData({ geojson: data, id: new Date().getTime(), props: props });
        }
    };

    async function getRegions(latlng) {
        setRegionData(null);
        await apiGet(`${process.env.REACT_APP_USER_API_SITE}/mapapi/regions-by-latlon`, {
            params: {
                lat: latlng.lat.toFixed(6),
                lon: latlng.lng.toFixed(6),
            },
        }).then((res) => {
            const regions = formattingRegions(res.data.regions);
            setRegionData({
                regions: regions,
                latlng: latlng,
            });
        });
    }

    function addFavorite(latlng) {
        ctx.setAddFavorite({ location: latlng, openKey: Date.now() });
    }

    function addWpt(latlng) {
        ctx.setAddFavorite({ location: latlng, editTrack: true, openKey: Date.now() });
    }

    function formattingRegions(regions) {
        return regions.join(', ').replaceAll('_', ' ');
    }

    function copyCoordinates(latlng) {
        navigator.clipboard.writeText(latlng.lat.toFixed(6) + ',' + latlng.lng.toFixed(6));
    }

    function copyMvtTileUrl(latlng) {
        const urls = getMvtTileDownloads(map, latlng).map((tile) => tile.url);
        navigator.clipboard.writeText(urls.join('\n'));
    }

    function openWeather(latlng) {
        ctx.setOpenMenu({ id: MENU_IDS.weather, latlng: latlng });
    }

    async function downloadMvtTile(latlng) {
        for (const tile of getMvtTileDownloads(map, latlng)) {
            try {
                const response = await fetch(tile.url);
                if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);

                const url = URL.createObjectURL(await response.blob());
                const link = document.createElement('a');
                link.href = url;
                link.download = tile.name;
                link.click();
                setTimeout(() => URL.revokeObjectURL(url));
            } catch (error) {
                console.warn('MVT tile download failed', tile.url, error);
            }
        }
    }

    const showMenuItem = () => {
        return ctx.currentObjectType !== OBJECT_TRACK_ANALYZER;
    };

    const showDownloadTile = Boolean(
        ctx.develFeatures && clickLatLng && isMvtTileURL(mtx.tileURL) && getMvtTileDownloads(map, clickLatLng).length
    );

    return (
        <>
            <div
                ref={anchorEl}
                style={{
                    position: 'absolute',
                    top: menuPosition?.mouseY || 0,
                    left: menuPosition?.mouseX || 0,
                    width: 1,
                    height: 1,
                    pointerEvents: 'none',
                }}
            />
            <Popover
                id={'se-context-menu'}
                anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'left',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'left',
                }}
                open={open}
                anchorEl={anchorEl.current}
                disablePortal={true}
                onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                        handleClose();
                    }
                }}
            >
                <ClickAwayListener
                    onClickAway={() => {
                        handleClose();
                    }}
                >
                    <Box className={styles.contextMenu}>
                        {/* Where I am */}
                        {ctx.develFeatures && (
                            <MenuItem
                                id={'se-where-i-am'}
                                className={styles.contextMenuItem}
                                onClick={() => handleMenuItemClick(whereAmI)}
                            >
                                <ListItemIcon className={styles.contextMenuIcon}>
                                    <MyLocationIcon />
                                </ListItemIcon>
                                <ListItemText className={styles.contextMenuItemText}>{t('where_am_i')}</ListItemText>
                            </MenuItem>
                        )}
                        {/* Weather */}
                        <MenuItem
                            id={'se-open-weather-action'}
                            className={styles.contextMenuItem}
                            onClick={() => handleMenuItemClick(openWeather)}
                        >
                            <ListItemIcon className={styles.contextMenuIcon}>
                                <WeatherIcon />
                            </ListItemIcon>
                            <ListItemText className={styles.contextMenuItemText}>
                                {t('open_weather_action')}
                            </ListItemText>
                        </MenuItem>
                        <Divider className={styles.dividerMenu} />
                        {/*Create new route */}
                        {showMenuItem() && !ctx.createTrack?.enable && (
                            <MenuItem
                                id={'se-create-route-action'}
                                className={styles.contextMenuItem}
                                onClick={() => handleMenuItemClick((latlng) => TracksManager.createTrack(ctx, latlng))}
                            >
                                <ListItemIcon className={styles.contextMenuIcon}>
                                    <PlanRouteIcon />
                                </ListItemIcon>
                                <ListItemText className={styles.contextMenuItemText}>
                                    {t('plan_route_create_new_route')}
                                </ListItemText>
                            </MenuItem>
                        )}
                        {/*Add wpt */}
                        {ctx.createTrack?.enable && (
                            <>
                                {/* PROTOTYPE #3480: a route point here, next to a waypoint (Android "Add point") */}
                                <MenuItem
                                    id={'se-add-route-point-action'}
                                    className={styles.contextMenuItem}
                                    onClick={() =>
                                        handleMenuItemClick((latlng) =>
                                            window.dispatchEvent(
                                                new CustomEvent('osmand-plan-route-add-point', { detail: { latlng } })
                                            )
                                        )
                                    }
                                >
                                    <ListItemIcon className={styles.contextMenuIcon}>
                                        <PlanRouteIcon />
                                    </ListItemIcon>
                                    <ListItemText className={styles.contextMenuItemText}>
                                        {t('web:coord_input_add_point')}
                                    </ListItemText>
                                </MenuItem>
                                <MenuItem
                                    id={'se-add-wpt-action'}
                                    className={styles.contextMenuItem}
                                    onClick={() => handleMenuItemClick(addWpt)}
                                >
                                    <ListItemIcon className={styles.contextMenuIcon}>
                                        <FavoriteAddIcon />
                                    </ListItemIcon>
                                    <ListItemText className={styles.contextMenuItemText}>
                                        {t('add_waypoint')}
                                    </ListItemText>
                                </MenuItem>
                                <Divider className={styles.dividerMenu} />
                            </>
                        )}
                        {/*Add favorite */}
                        {showMenuItem() && (
                            <MenuItem
                                id={'se-add-favorite-action'}
                                className={styles.contextMenuItem}
                                onClick={() => handleMenuItemClick(addFavorite)}
                            >
                                <ListItemIcon className={styles.contextMenuIcon}>
                                    <FavoriteAddIcon />
                                </ListItemIcon>
                                <ListItemText className={styles.contextMenuItemText}>
                                    {t('favourites_context_menu_add')}
                                </ListItemText>
                            </MenuItem>
                        )}
                        {showMenuItem() && <Divider className={styles.dividerMenu} />}
                        {/*Direction from */}
                        <MenuItem
                            id={'se-direction-action-from'}
                            className={styles.contextMenuItem}
                            onClick={() =>
                                handleMenuItemClick((latlng) => {
                                    if (ctx.currentObjectType === OBJECT_TRACK_ANALYZER) {
                                        ctx.setTrackAnalyzer((prev) => {
                                            return { ...prev, start: latlng };
                                        });
                                    } else {
                                        ctx.setCurrentObjectType(OBJECT_TYPE_NAVIGATION_ALONE);
                                        navigateSetStartOrFinish({ latlng, target: ROUTE_POINTS_START });
                                    }
                                })
                            }
                        >
                            <ListItemIcon className={styles.contextMenuIcon}>
                                <RouteFromIcon />
                            </ListItemIcon>
                            <ListItemText className={styles.contextMenuItemText}>
                                {ctx.currentObjectType === OBJECT_TRACK_ANALYZER
                                    ? 'Point A'
                                    : t('context_menu_item_directions_from')}
                            </ListItemText>
                        </MenuItem>
                        {/*Direction via */}
                        {startPoint && finishPoint && (
                            <MenuItem
                                id={'se-direction-action-via'}
                                className={styles.contextMenuItem}
                                onClick={() =>
                                    handleMenuItemClick((latlng) => routeObject.routeAddViaPoint({ ll: latlng }))
                                }
                            >
                                <ListItemIcon className={styles.contextMenuIcon}>
                                    <RouteViaIcon />
                                </ListItemIcon>
                                <ListItemText className={styles.contextMenuItemText}>
                                    {t('add_intermediate_point')}
                                </ListItemText>
                            </MenuItem>
                        )}
                        {/*Direction to */}
                        <MenuItem
                            id={'se-direction-action-to'}
                            className={styles.contextMenuItem}
                            onClick={() =>
                                handleMenuItemClick((latlng) => {
                                    if (ctx.currentObjectType === OBJECT_TRACK_ANALYZER) {
                                        ctx.setTrackAnalyzer((prev) => {
                                            return { ...prev, finish: latlng };
                                        });
                                    } else {
                                        ctx.setCurrentObjectType(OBJECT_TYPE_NAVIGATION_ALONE);
                                        navigateSetStartOrFinish({ latlng, target: ROUTE_POINTS_FINISH });
                                    }
                                })
                            }
                        >
                            <ListItemIcon className={styles.contextMenuIcon}>
                                <RouteToIcon />
                            </ListItemIcon>
                            <ListItemText className={styles.contextMenuItemText}>
                                {ctx.currentObjectType === OBJECT_TRACK_ANALYZER
                                    ? 'Point B'
                                    : t('context_menu_item_directions_to')}
                            </ListItemText>
                        </MenuItem>
                        <Divider className={styles.dividerMenu} />
                        {/*Copy coordinates */}
                        <MenuItem
                            className={styles.contextMenuItem}
                            onClick={() => handleMenuItemClick(copyCoordinates)}
                        >
                            <ListItemIcon className={styles.contextMenuIcon}>
                                <CoordinatesIcon />
                            </ListItemIcon>
                            <ListItemText className={styles.contextMenuItemText}>{t('copy_coordinates')}</ListItemText>
                        </MenuItem>
                        <Divider className={styles.dividerMenu} />
                        {showDownloadTile && (
                            <>
                                <MenuItem
                                    id={'se-download-mvt-tile'}
                                    className={styles.contextMenuItem}
                                    onClick={() => handleMenuItemClick(downloadMvtTile)}
                                >
                                    <ListItemIcon className={styles.contextMenuIcon}>
                                        <DownloadIcon />
                                    </ListItemIcon>
                                    <ListItemText className={styles.contextMenuItemText}>
                                        Download MVT tile
                                    </ListItemText>
                                </MenuItem>
                                <MenuItem
                                    id={'se-copy-mvt-tile-url'}
                                    className={styles.contextMenuItem}
                                    onClick={() => handleMenuItemClick(copyMvtTileUrl)}
                                >
                                    <ListItemIcon className={styles.contextMenuIcon}>
                                        <CopyIcon />
                                    </ListItemIcon>
                                    <ListItemText className={styles.contextMenuItemText}>
                                        Copy MVT tile URL
                                    </ListItemText>
                                </MenuItem>
                                <Divider className={styles.dividerMenu} />
                            </>
                        )}
                        {/*Add pin */}
                        {ctx.develFeatures && !location.pathname.includes(POI_URL) && showMenuItem() && (
                            <MenuItem
                                id={'se-add-pin-action'}
                                className={styles.contextMenuItem}
                                onClick={() => handleMenuItemClick((latlng) => mtx.setPinPoint(latlng))}
                            >
                                <ListItemIcon className={styles.contextMenuIcon}>
                                    <AddPinIcon />
                                </ListItemIcon>
                                <ListItemText className={styles.contextMenuItemText}>Add pin</ListItemText>
                            </MenuItem>
                        )}
                        {/*Show regions */}
                        <MenuItem
                            id={'se-show-regions-action'}
                            className={styles.contextMenuItem}
                            onClick={() =>
                                handleMenuItemClick((latlng) => (ltx.loginUser ? getRegions(latlng) : openLogin()))
                            }
                        >
                            <ListItemIcon className={styles.contextMenuIcon}>
                                <ShowRegionsIcon />
                            </ListItemIcon>
                            <ListItemText className={styles.contextMenuItemText}>Show regions</ListItemText>
                        </MenuItem>
                    </Box>
                </ClickAwayListener>
            </Popover>
        </>
    );
}
