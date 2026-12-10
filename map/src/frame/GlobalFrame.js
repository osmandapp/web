import React, { useContext, useEffect, useState } from 'react';
import { Alert, Box, Button, Dialog, Snackbar } from '@mui/material';
import OsmAndMap from '../map/OsmAndMap';
import MainMenu from '../menu/MainMenu';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import AppContext, {
    OBJECT_TYPE_CLOUD_TRACK,
    OBJECT_TYPE_LOCAL_TRACK,
    TRAVEL_ROUTE_ID_PARAM,
} from '../context/AppContext';
import TravelContext from '../context/TravelContext';
import MapContext from '../context/MapContext';
import GeneralPanelButtons from './panelbuttons/GeneralPanelButtons';
import { GlobalConfirmationDialog } from '../dialogs/GlobalConfirmationDialog';
import HeaderMenu from './components/header/HeaderMenu';
import {
    HEADER_SIZE,
    INSTALL_BANNER_SIZE,
    MAIN_MENU_MIN_SIZE,
    MAIN_MENU_OPEN_SIZE,
    MAIN_PAGE_TYPE,
    MAIN_URL_WITH_SLASH,
    MENU_INFO_CLOSE_SIZE,
    MENU_INFO_OPEN_SIZE,
    MAP_OBJ_URL,
    POI_URL,
    STOP_URL,
    isTravelPath,
    liveHash,
} from '../manager/GlobalManager';
import { useWindowSize } from '../util/hooks/useWindowSize';
import DialogTitle from '@mui/material/DialogTitle';
import dialogStyles from '../dialogs/dialog.module.css';
import styles from './frame.module.css';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import isEmpty from 'lodash-es/isEmpty';
import {
    createTrackGroups,
    getGpxFiles,
    filterSmartFolders,
    TRACK_VISIBLE_FLAG,
    FIT_BOUNDS_EXTRA_PADDING,
} from '../manager/track/TracksManager';
import { addCloseTracksToRecently, VISIBLE_SHARE_MARKER } from '../menu/visibletracks/VisibleTracks';
import PhotosModal from '../menu/search/explore/PhotosModal';
import InstallBanner from './components/InstallBanner';
import OfflineNotification from './components/OfflineNotification';
import { hideAllTracks } from '../manager/track/DeleteTrackManager';
import GlobalGraph, { TYPE_TRACK } from '../graph/mapGraph/GlobalGraph';
import TracksFileDragController from './TracksFileDragController';
import LoginContext from '../context/LoginContext';
import { poiUrlParams } from '../manager/PoiManager';
import { createUrlParams } from '../util/Utils';
import { useGpxFileDragRootZone } from '../util/hooks/useGpxFileDragZone';

const ENCODED_COMMA = '%2C';
const ENCODED_COLON = '%3A';
const ENCODED_SEMICOLON = '%3B';

const GlobalFrame = () => {
    const ctx = useContext(AppContext);
    const ttx = useContext(TravelContext);
    const ltx = useContext(LoginContext);
    const mtx = useContext(MapContext);

    const rootDragHandlers = useGpxFileDragRootZone();

    const [showInfoBlock, setShowInfoBlock] = useState(false);
    const [historyClears, setHistoryClears] = useState(0);
    const [openMainMenu, setOpenMainMenu] = useState(false);
    const [openErrorDialog, setOpenErrorDialog] = useState(false);
    const [menuInfo, setMenuInfo] = useState(null);

    const [width, height, mobile] = useWindowSize();

    // prototype #3479/#3480: graph of the open track under the map on desktop (mobile keeps it in the menu)
    useEffect(() => {
        const track = ctx.selectedGpxFile;
        const trackOpen =
            [OBJECT_TYPE_CLOUD_TRACK, OBJECT_TYPE_LOCAL_TRACK].includes(ctx.currentObjectType) &&
            (track?.points?.length > 1 || track?.tracks?.some((t) => t.points?.length > 1));
        const show = !mobile && !!trackOpen && !ctx.trackGraphHidden;
        ctx.setGlobalGraph((prev) => {
            if (prev.type && prev.type !== TYPE_TRACK) {
                return prev; // the track analyzer owns the graph
            }
            if (prev.show === show && (!show || prev.type === TYPE_TRACK)) {
                return prev;
            }
            return { ...prev, show, type: show ? TYPE_TRACK : null };
        });
    }, [ctx.currentObjectType, ctx.selectedGpxFile, mobile, ctx.trackGraphHidden]);
    const navigate = useNavigate();
    const location = useLocation();
    const [searchParams] = useSearchParams();

    const [showInstallBanner, setShowInstallBanner] = useState(false);

    const MAIN_MENU_SIZE = openMainMenu ? `${MAIN_MENU_OPEN_SIZE}px` : `${MAIN_MENU_MIN_SIZE}px`;
    const MENU_INFO_SIZE =
        menuInfo || ltx.openLoginMenu || ctx.infoBlockWidth === `${MENU_INFO_OPEN_SIZE}px`
            ? `${MENU_INFO_OPEN_SIZE}px`
            : `${MENU_INFO_CLOSE_SIZE}px`;
    const NAVIGATION_SETTINGS_WIDTH = ctx.openNavigationSettings ? MENU_INFO_OPEN_SIZE : 0;
    const TRANSPORT_ROUTE_DETAILS_WIDTH =
        ctx.selectedTransportRoute && !ctx.selectedTransportRoute.isPreview ? MENU_INFO_OPEN_SIZE : 0;
    const TOTAL_MENU_INFO_WIDTH =
        Number(MENU_INFO_SIZE.replace('px', '')) + NAVIGATION_SETTINGS_WIDTH + TRANSPORT_ROUTE_DETAILS_WIDTH;

    // check configure map state
    useEffect(() => {
        if (!ctx.configureMapState.showTracks) {
            hideAllTracks(ctx);
        }
    }, [ctx.configureMapState]);

    useEffect(() => {
        if (menuInfo) {
            ctx.setInfoBlockWidth(`${MENU_INFO_OPEN_SIZE}px`);
        }
    }, [menuInfo]);

    useEffect(() => {
        const userAgent = window.navigator.userAgent.toLowerCase();

        const mobileDeviceRegex = /android|iphone|ipad|ipod/i;
        const isMobileDevice = mobileDeviceRegex.test(userAgent);

        const isIOS = /iphone|ipad|ipod/.test(userAgent);
        const isSafari = isIOS && /safari/.test(userAgent) && !/crios|fxios|edgios|opios/.test(userAgent);

        setShowInstallBanner(isMobileDevice && !isSafari);
    }, [height, width]);

    useEffect(() => {
        const topPadding = HEADER_SIZE + (showInstallBanner ? INSTALL_BANNER_SIZE : 0);
        mtx.mutateFitBoundsPadding((o) => (o.top = topPadding + FIT_BOUNDS_EXTRA_PADDING));
    }, [showInstallBanner]);

    // URL normalization
    useEffect(() => {
        const currentSearch = location.search;
        if (!currentSearch) return;

        const hasEncodedChars =
            currentSearch.includes(ENCODED_COMMA) ||
            currentSearch.includes(ENCODED_COLON) ||
            currentSearch.includes(ENCODED_SEMICOLON);

        if (!hasEncodedChars) return;

        const searchParams = new URLSearchParams(currentSearch);
        const params = {};
        searchParams.forEach((value, key) => {
            params[key] = value;
        });

        const normalizedSearch = createUrlParams(params);

        if (normalizedSearch !== currentSearch) {
            const newUrl = location.pathname + normalizedSearch + liveHash();
            window.history.replaceState(window.history.state, '', newUrl);
        }
    }, [location.search]);

    // remove garmin param from url after processing it in GarminConnectManager
    useEffect(() => {
        const params = new URLSearchParams(globalThis.location.search);
        if (!params.has('garmin')) {
            return;
        }
        params.delete('garmin');
        const qs = params.toString();
        const newUrl = location.pathname + (qs ? `?${qs}` : '') + (globalThis.location.hash || '');
        globalThis.history.replaceState(globalThis.history.state, '', newUrl);
    }, [location.search, location.pathname]);

    useEffect(() => {
        if (ctx.infoBlockWidth === `${MENU_INFO_CLOSE_SIZE}px`) {
            setShowInfoBlock(false);
            if (menuInfo !== null) {
                setMenuInfo(null);
            }
            if (location.pathname !== MAIN_URL_WITH_SLASH) {
                if (ctx.pageParams[MAIN_PAGE_TYPE] !== undefined) {
                    navigate(MAIN_URL_WITH_SLASH + ctx.pageParams[MAIN_PAGE_TYPE] + liveHash());
                } else {
                    navigate(MAIN_URL_WITH_SLASH + liveHash());
                }
            }
        }
    }, [ctx.infoBlockWidth]);

    useEffect(() => {
        setOpenErrorDialog(!!ctx.trackErrorMsg);
    }, [ctx.trackErrorMsg]);

    // add new files to visible tracks
    useEffect(() => {
        if (!isEmpty(ctx.gpxFiles)) {
            let savedVisible = JSON.parse(localStorage.getItem(TRACK_VISIBLE_FLAG));
            const { newVisFiles, newVisFilesNames } = processTracks(ctx.gpxFiles, savedVisible);
            mergeVisibleTracks(savedVisible, newVisFiles, newVisFilesNames, false);
        } else {
            if (isEmpty(ctx.shareWithMeFiles?.tracks)) {
                let newVisFiles = {
                    old: [],
                    new: [],
                };
                ctx.setVisibleTracks({ ...newVisFiles });
            }
        }
    }, [ctx.gpxFiles]);

    useEffect(() => {
        if (!isEmpty(ctx.shareWithMeFiles?.tracks)) {
            let savedVisible = JSON.parse(localStorage.getItem(TRACK_VISIBLE_FLAG));
            const { newVisFiles, newVisFilesNames } = processTracks(
                ctx.shareWithMeFiles.tracks,
                savedVisible,
                VISIBLE_SHARE_MARKER
            );
            mergeVisibleTracks(savedVisible, newVisFiles, newVisFilesNames, true);
        } else {
            if (isEmpty(ctx.gpxFiles)) {
                let newVisFiles = {
                    old: [],
                    new: [],
                };
                ctx.setVisibleTracks({ ...newVisFiles });
            }
        }
    }, [ctx.shareWithMeFiles]);

    useEffect(() => {
        const objectUrl = location.pathname.includes(POI_URL) || location.pathname.includes(MAP_OBJ_URL);
        if (objectUrl && (!ctx.selectedWptId || ctx.selectedWptId?.id === -1)) {
            ctx.setProcessingPoiByUrl(true);
            const params = {};
            Object.keys(poiUrlParams).forEach((key) => {
                params[key] = searchParams.get(poiUrlParams[key]);
            });
            ctx.setPoiByUrl((prev) => {
                return {
                    ...prev,
                    params,
                };
            });
        } else {
            ctx.setProcessingPoiByUrl(false);
            ctx.setPoiByUrl((prev) => {
                return prev ? { ...prev, open: false } : prev;
            });
        }
    }, [location.pathname]);

    useEffect(() => {
        if (location.pathname.includes(STOP_URL)) {
            ctx.setProcessingStopByUrl(true);
            ctx.setStopByUrl((prev) => {
                return {
                    ...prev,
                    params: {
                        id: searchParams.get('id'),
                        pin: searchParams.get('pin'),
                    },
                };
            });
        } else {
            ctx.setProcessingStopByUrl(false);
            ctx.setStopByUrl((prev) => {
                return prev ? { ...prev, open: false } : prev;
            });
        }
    }, [location.pathname]);

    useEffect(() => {
        const routeId = searchParams.get(TRAVEL_ROUTE_ID_PARAM);
        if (isTravelPath(location.pathname)) {
            if (routeId) {
                ttx.setTravelRouteIdByUrl(routeId);
                ttx.setProcessingTravelRouteByUrl(true);
                setShowInfoBlock(true);
                ctx.setInfoBlockWidth(MENU_INFO_OPEN_SIZE + 'px');
            } else {
                ttx.setTravelRouteIdByUrl(null);
                ttx.setProcessingTravelRouteByUrl(false);
            }
        }
    }, [location.pathname, location.search]);

    function mergeVisibleTracks(savedVisible, newVisFiles, newVisFilesNames, shared) {
        savedVisible = savedVisible ?? { old: [], new: [], open: [] };
        const filterCondition = (name) =>
            shared ? !name.startsWith(VISIBLE_SHARE_MARKER) : name.startsWith(VISIBLE_SHARE_MARKER);

        // get other track names and add them to the visible tracks with the same order
        const otherTrackNames = {
            old: savedVisible.old.filter(filterCondition),
            new: savedVisible.new.filter(filterCondition),
            open: savedVisible.open.filter(filterCondition),
        };

        const mergedVisFilesNames = {
            old: [...new Set([...newVisFilesNames.old, ...otherTrackNames.old].filter(Boolean))],
            new: [...new Set([...newVisFilesNames.new, ...otherTrackNames.new].filter(Boolean))],
            open: [...new Set([...newVisFilesNames.open, ...otherTrackNames.open].filter(Boolean))],
        };

        localStorage.setItem(TRACK_VISIBLE_FLAG, JSON.stringify(mergedVisFilesNames));

        // merge visible tracks with the same order (save the order of the other tracks)
        const mergedVisFiles = {
            old: [
                ...newVisFiles.old.filter(
                    (track) => !ctx.visibleTracks?.old.some((existing) => existing.name === track.name)
                ),
                ...(ctx.visibleTracks?.old.filter(
                    (track) => !newVisFiles.new.some((newTrack) => newTrack.name === track.name)
                ) || []),
            ],
            new: [
                ...newVisFiles.new.filter(
                    (track) => !ctx.visibleTracks?.new.some((existing) => existing.name === track.name)
                ),
                ...(ctx.visibleTracks?.new || []),
            ],
        };

        ctx.setVisibleTracks(mergedVisFiles);
    }

    const processTracks = (files, savedVisible, prefix = '') => {
        // ensure savedVisible is never null/undefined (e.g. first run with empty localStorage)
        savedVisible = savedVisible ?? { old: [], new: [], open: [] };
        // filter out empty values
        Object.keys(savedVisible).forEach((key) => {
            savedVisible[key] = (savedVisible[key] || []).filter(Boolean);
        });

        let oldFiles = [];
        savedVisible.old.forEach((name) => {
            const fileName = name.startsWith(prefix) ? name.slice(prefix.length) : name;
            const file = files[fileName];
            if (file && !file.delete) {
                oldFiles.push(file);
            }
        });
        // don't update old files, update only new ones
        let newVisFiles = {
            old: oldFiles,
            new: [],
        };
        // for localStorage
        let newVisFilesNames = {
            old: savedVisible ? savedVisible.old : [],
            new: [],
            open: savedVisible ? savedVisible.open : [],
        };

        Object.values(files).forEach((f) => {
            if (!f?.name || f?.delete) {
                return;
            }
            const fileName = `${prefix}${f.name}`;
            if (
                (savedVisible.open.includes(fileName) && !isOldVisibleTrack(savedVisible, f, prefix)) ||
                isNewVisibleTrack(savedVisible, f, prefix)
            ) {
                if (isNewVisibleTrack(savedVisible, f, prefix)) {
                    const ind = savedVisible.new.findIndex((n) => n === fileName);
                    if (ind !== -1 && !newVisFiles.new[ind]) {
                        // If the new array at the index is empty, simply assign the current element
                        newVisFiles.new[ind] = f;
                        newVisFilesNames.new[ind] = fileName;
                    } else {
                        // Otherwise, find the next available index and assign the element
                        let nextFreeIndex = newVisFiles.new.findIndex((el) => !el);
                        if (nextFreeIndex === -1) {
                            // If no free indexes are found, append to the end of the array
                            newVisFiles.new.push(f);
                            newVisFilesNames.new.push(fileName);
                        } else {
                            // Assign the element to the next free index
                            newVisFiles.new[nextFreeIndex] = f;
                            newVisFilesNames.new[nextFreeIndex] = fileName;
                        }
                    }
                } else {
                    // If it's not a new visible track, simply push the element to both arrays
                    newVisFiles.new.push(f);
                    newVisFilesNames.new.push(fileName);
                }
            } else {
                if (isOldVisibleTrack(savedVisible, f, prefix)) {
                    if (savedVisible.open.includes(fileName)) {
                        newVisFiles.new.push(f);
                        newVisFilesNames.new.push(fileName);
                        const ind = savedVisible.old.findIndex((n) => n === fileName);
                        if (ind !== -1) {
                            savedVisible.old.splice(ind, 1);
                        }
                    }
                }
            }
        });

        return { newVisFiles, newVisFilesNames };
    };

    useEffect(() => {
        if (ctx.openVisibleMenu?.open) {
            const savedVisible = JSON.parse(localStorage.getItem(TRACK_VISIBLE_FLAG));
            const newVisFilesNames = {
                old: savedVisible.old || [],
                new: savedVisible.new || [],
                open: savedVisible.open || [],
            };
            localStorage.setItem(TRACK_VISIBLE_FLAG, JSON.stringify(newVisFilesNames));
        } else {
            if (!isEmpty(ctx.visibleTracks)) {
                addCloseTracksToRecently(ctx);
            }
        }
    }, [ctx.openVisibleMenu?.open]);
    // create track groups
    useEffect(() => {
        if (!isEmpty(ctx.listFiles)) {
            const files = getGpxFiles(ctx.listFiles);
            const trackGroups = createTrackGroups({ files, ctx });
            ctx.setTracksGroups(trackGroups);
        } else {
            const smartFolders = filterSmartFolders(ctx.tracksGroups);
            ctx.setTracksGroups(smartFolders);
        }
    }, [ctx.listFiles, ctx.selectedSort]);

    function isOldVisibleTrack(names, file, prefix = '') {
        return names.old.some((n) => n === `${prefix}${file.name}`);
    }

    function isNewVisibleTrack(names, file, prefix = '') {
        return names.new.some((n) => n === `${prefix}${file.name}`);
    }

    const handleCloseNotification = (event, reason) => {
        if (reason === 'clickaway') return;
        ctx.setNotification(null);
    };

    return (
        <Box sx={{ display: 'flex', maxHeight: `${height}px`, overflow: 'hidden' }} {...rootDragHandlers}>
            <InstallBanner showInstallBanner={showInstallBanner} />
            <HeaderMenu showInstallBanner={showInstallBanner} />
            <Box
                sx={{
                    width: { xs: `calc(100%)` },
                    mr: ctx.infoBlockWidth,
                }}
            >
                <GlobalConfirmationDialog />
                <TracksFileDragController />
                <OsmAndMap mainMenuWidth={MAIN_MENU_MIN_SIZE + 'px'} menuInfoWidth={MENU_INFO_SIZE} />
                {ctx.globalGraph?.show && <GlobalGraph key={ctx.globalGraph.type} type={ctx.globalGraph.type} />}
                <Snackbar
                    id="se-notification"
                    open={!!ctx.notification}
                    autoHideDuration={3000}
                    anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                    sx={{ mt: `${HEADER_SIZE}px` }}
                    onClose={handleCloseNotification}
                >
                    <Alert className={styles.notification} severity={ctx.notification?.severity}>
                        {ctx.notification?.text}
                    </Alert>
                </Snackbar>
                <OfflineNotification />
                <GeneralPanelButtons
                    mainMenuWidth={MAIN_MENU_MIN_SIZE + 'px'}
                    menuInfoWidth={`${TOTAL_MENU_INFO_WIDTH}px`}
                    showInfoBlock={showInfoBlock}
                    setShowInfoBlock={setShowInfoBlock}
                    historyClears={historyClears}
                    setMenuInfo={setMenuInfo}
                    showInstallBanner={showInstallBanner}
                />
                {ctx.selectedPhotoInd !== -1 && <PhotosModal photos={ctx.photoGallery} />}
            </Box>
            <MainMenu
                size={MAIN_MENU_SIZE}
                infoSize={MENU_INFO_SIZE}
                openMainMenu={openMainMenu}
                setOpenMainMenu={setOpenMainMenu}
                menuInfo={menuInfo}
                setMenuInfo={setMenuInfo}
                showInfoBlock={showInfoBlock}
                setShowInfoBlock={setShowInfoBlock}
                setHistoryClears={setHistoryClears}
                showInstallBanner={showInstallBanner}
            />
            <Dialog id={'se-error-dialog'} open={openErrorDialog} onClose={() => setOpenErrorDialog(false)}>
                <DialogTitle className={dialogStyles.title}>{ctx.trackErrorMsg?.title}</DialogTitle>
                <DialogContent className={dialogStyles.content}>{ctx.trackErrorMsg?.msg}</DialogContent>
                <DialogActions>
                    <Button className={dialogStyles.button} onClick={() => ctx.setTrackErrorMsg(null)}>
                        Ok
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default GlobalFrame;
