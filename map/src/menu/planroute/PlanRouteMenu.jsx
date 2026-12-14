import React, { useContext, useEffect, useState } from 'react';
import LocalTrackItem from './LocalTrackItem';
import AppContext, { OBJECT_TYPE_LOCAL_TRACK } from '../../context/AppContext';
import TracksManager, { createTrackGroups, getGpxFiles, withClosePrev } from '../../manager/track/TracksManager';
import isEmpty from 'lodash-es/isEmpty';
import { HEADER_SIZE, liveHash, MAIN_URL_WITH_SLASH, TRACKS_URL } from '../../manager/GlobalManager';
import gStyles from '../gstylesmenu.module.css';
import styles from './planroute.module.css';
import { Box, Tooltip, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import HeaderWithUnderline from '../../frame/components/header/HeaderWithUnderline';
import ThickDivider from '../../frame/components/dividers/ThickDivider';
import DefaultItem from '../../frame/components/items/DefaultItem';
import SubTitleMenu from '../../frame/components/titles/SubTitleMenu';
import ActionIconBtn from '../../frame/components/btns/ActionIconBtn';
import LoginContext from '../../context/LoginContext';
import DeleteLocalTrackDialog from '../../dialogs/tracks/DeleteLocalTrackDialog';
import { getNamedLocalTracks } from '../../context/LocalTrackStorage';
import { ReactComponent as AddTrackIcon } from '../../assets/icons/ic_action_track_add.svg';
import { ReactComponent as FolderIcon } from '../../assets/icons/ic_action_folder.svg';
import { ReactComponent as ImportIcon } from '../../assets/icons/ic_action_folder_import_outlined.svg';
import { ReactComponent as ClearIcon } from '../../assets/icons/ic_action_clear_all_fields.svg';
import { useTranslation } from 'react-i18next';
import { useWindowSize } from '../../util/hooks/useWindowSize';
import { useElementHeight } from '../../util/hooks/useElementHeight';
import VirtualizedList from '../../frame/components/VirtualizedList';
import LocalGpxUploader from '../../frame/util/LocalGpxUploader';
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
    const ltx = useContext(LoginContext);
    const { t } = useTranslation();
    const [, height] = useWindowSize();
    const navigate = useNavigate();
    const [listContainerRef, listHeight] = useElementHeight();
    const [openClearAll, setOpenClearAll] = useState(false);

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

    const tracks = getNamedLocalTracks(ctx);
    const rows = [
        <DefaultItem
            key="create-route"
            id="se-plan-route-create"
            icon={<AddTrackIcon />}
            name={t('plan_route_create_new_route')}
            onClick={() => TracksManager.createTrack(ctx)}
        />,
        ltx.isLoggedIn() && (
            <DefaultItem
                key="open-existing-track"
                id="se-plan-route-open-existing"
                icon={<FolderIcon />}
                name={t('plan_route_open_existing_track')}
                onClick={() => navigate(MAIN_URL_WITH_SLASH + TRACKS_URL + liveHash())}
            />
        ),
        <LocalGpxUploader key="import-track">
            <DefaultItem id="se-plan-route-import" icon={<ImportIcon />} name={t('plan_route_import_track')} />
        </LocalGpxUploader>,
        <ThickDivider key="divider" />,
        <SubTitleMenu
            key="local-tracks-title"
            text={[t('web:local_tracks'), tracks.length].filter(Boolean).join(' · ')}
            rightContent={
                tracks.length > 0 && (
                    <Tooltip title={t('shared_string_clear_all')} arrow>
                        <span>
                            <ActionIconBtn
                                id="se-local-tracks-clear"
                                icon={<ClearIcon />}
                                onClick={() => setOpenClearAll(true)}
                            />
                        </span>
                    </Tooltip>
                )
            }
        />,
        <Typography key="local-tracks-desc" className={styles.hint}>
            {t('web:local_tracks_desc')}
        </Typography>,
        ...tracks.map((track) => <LocalTrackItem key={'localtrack-' + track.name} track={track} />),
    ].filter(Boolean);

    return (
        <Box sx={{ height: `${height - HEADER_SIZE}px` }} className={gStyles.scrollMainBlock}>
            <HeaderWithUnderline title={t('web:plan_route')} titleId="se-configure-map-menu-name" onClose={close} />
            <Box ref={listContainerRef} className={gStyles.scrollMainBlock}>
                <VirtualizedList
                    items={rows}
                    renderItem={(row) => row}
                    getItemKey={(row) => row.key}
                    height={listHeight}
                    fillHeight
                />
            </Box>
            {openClearAll && <DeleteLocalTrackDialog setOpenDialog={setOpenClearAll} all={true} />}
        </Box>
    );
}
