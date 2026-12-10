import React, { useContext, useEffect, useRef, useState } from 'react';
import { saveTrackToLocal } from '../../manager/track/SaveTrackManager';
import LocalTrackItem from './LocalTrackItem';
import AppContext, { OBJECT_TYPE_LOCAL_TRACK } from '../../context/AppContext';
import TracksManager, { createTrackGroups, getGpxFiles, withClosePrev } from '../../manager/track/TracksManager';
import isEmpty from 'lodash-es/isEmpty';
import { HEADER_SIZE, MAIN_URL_WITH_SLASH, TRACKS_URL } from '../../manager/GlobalManager';
import gStyles from '../gstylesmenu.module.css';
import { Box, Button, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import HeaderWithUnderline from '../../frame/components/header/HeaderWithUnderline';
import ThickDivider from '../../frame/components/dividers/ThickDivider';
import LoginContext from '../../context/LoginContext';
import DeleteLocalTrackDialog from '../../dialogs/tracks/DeleteLocalTrackDialog';
import { ReactComponent as AddTrackIcon } from '../../assets/icons/ic_action_track_add.svg';
import { ReactComponent as FolderIcon } from '../../assets/icons/ic_action_folder.svg';
import { ReactComponent as ImportIcon } from '../../assets/icons/ic_action_folder_import_outlined.svg';
import headerStyles from '../trackfavmenu.module.css';
import { useTranslation } from 'react-i18next';
import { useWindowSize } from '../../util/hooks/useWindowSize';
import LocalGpxUploader from '../../frame/util/LocalGpxUploader';
import ProtoDemoLoader from './ProtoDemoLoader';
import { closeHeader } from '../actions/HeaderHelper';

export function openSelectedLocalTrack(ctx) {
    const track = ctx.selectedLocalTrackObj;
    if (!track) {
        return;
    }
    const ref = ctx.localTracks.find((t) => t?.name === track.name);
    if (!ref) return;
    updateLocalTrack(ref, ctx);
    updateTrackInfoBlock(ctx);
    startEdit(ctx);
}

export function updateTrackInfoBlock(ctx) {
    ctx.setCurrentObjectType(OBJECT_TYPE_LOCAL_TRACK);
    ctx.setUpdateInfoBlock(true);
}

export function updateLocalTrack(ref, ctx) {
    ref.zoom = true;
    ref.selected = true;
    ref.wpts?.length > 0 && (ref.localRedrawWpts = true);
    ref.analysis = TracksManager.prepareAnalysis(ref.analysis);
    TracksManager.addDistance(ref); // recalc-distance-local
    ctx.setLocalTracks([...ctx.localTracks]);
    ctx.setSelectedGpxFile({ ...ref });
}

export function startEdit(ctx) {
    // call startEdit() before modifications
    ctx.setCreateTrack(
        withClosePrev(ctx, {
            enable: true, // start-editor
            edit: true,
        })
    );
}

export default function PlanRouteMenu() {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();
    const [, height] = useWindowSize();
    const ltx = useContext(LoginContext);
    const navigate = useNavigate();
    const [openClearAll, setOpenClearAll] = useState(false);

    // PROTOTYPE #3480 (do not merge): /map/plan/?demo=route opens a demo route
    // (selenium test-routed-osmand.gpx: car / bicycle / pedestrian sections + 7 waypoints)
    const demoLoaded = useRef(false);
    useEffect(() => {
        if (demoLoaded.current || new URLSearchParams(window.location.search).get('demo') !== 'route') {
            return;
        }
        demoLoaded.current = true;
        fetch(process.env.PUBLIC_URL + '/proto-planroute.gpx')
            .then((r) => r.blob())
            .then(async (blob) => {
                const track = await TracksManager.getTrackData(new File([blob], 'Demo route.gpx'));
                if (track) {
                    track.name = 'Demo route';
                    saveTrackToLocal({ ctx, track, selected: true, overwrite: true });
                }
            });
    }, []);

    // get gpx files and create groups
    useEffect(() => {
        if (!isEmpty(ctx.listFiles)) {
            //get gpx files
            const files = getGpxFiles(ctx.listFiles);
            //get groups
            const trackGroups = createTrackGroups({ files, ctx });
            ctx.setTracksGroups(trackGroups);
        } else {
            ctx.setTracksGroups([]);
        }
    }, [ctx.listFiles, ctx.setListFiles]);

    function close() {
        closeHeader({ ctx });
    }

    useEffect(() => {
        if (
            ctx.selectedLocalTrackObj &&
            ctx.currentObjectType === OBJECT_TYPE_LOCAL_TRACK &&
            !ctx.createTrack?.enable
        ) {
            openSelectedLocalTrack(ctx);
        }
    }, [ctx.selectedLocalTrackObj]);

    const tracks = ctx.localTracks.filter((track) => track?.name);

    // Same order as Android StartPlanRouteBottomSheet: Create new route, Open existing track, Import track,
    // then the local tracks. Header and rows follow the Tracks menu.
    const startAction = (id, Icon, name, onClick) => (
        <MenuItem id={id} className={headerStyles.item} onClick={onClick}>
            <ListItemIcon className={headerStyles.icon}>
                <Icon />
            </ListItemIcon>
            <ListItemText>
                <Typography variant="inherit" noWrap>
                    {name}
                </Typography>
            </ListItemText>
        </MenuItem>
    );

    return (
        <Box sx={{ height: `${height - HEADER_SIZE}px` }} className={gStyles.scrollMainBlock}>
            <HeaderWithUnderline title={t('web:plan_route')} titleId="se-configure-map-menu-name" onClose={close} />
            <Box className={gStyles.scrollActiveBlock}>
                {startAction('se-plan-route-create', AddTrackIcon, t('plan_route_create_new_route'), () =>
                    TracksManager.createTrack(ctx)
                )}
                {ltx.loginUser &&
                    startAction('se-plan-route-open-existing', FolderIcon, t('plan_route_open_existing_track'), () =>
                        navigate(MAIN_URL_WITH_SLASH + TRACKS_URL + window.location.hash)
                    )}
                <LocalGpxUploader>
                    {startAction('se-plan-route-import', ImportIcon, t('plan_route_import_track'), () => {})}
                </LocalGpxUploader>
                <ThickDivider />
                <ProtoDemoLoader />
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, pt: 1.5 }}>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 600, color: 'text.secondary', textTransform: 'uppercase' }}
                    >
                        {t('web:local_tracks')}
                        {tracks.length > 0 ? ` · ${tracks.length}` : ''}
                    </Typography>
                    {tracks.length > 0 && (
                        <Button
                            id="se-local-tracks-clear"
                            size="small"
                            color="error"
                            onClick={() => setOpenClearAll(true)}
                        >
                            {t('shared_string_clear_all')}
                        </Button>
                    )}
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ px: 2, pb: 1, pt: 0.5 }}>
                    {t('web:local_tracks_desc')}
                </Typography>
                {tracks.map((track, i) => (
                    <LocalTrackItem
                        key={'localtrack-' + track.name}
                        track={track}
                        isLastItem={i === tracks.length - 1}
                    />
                ))}
            </Box>
            {openClearAll && <DeleteLocalTrackDialog setOpenDialog={setOpenClearAll} />}
        </Box>
    );
}
