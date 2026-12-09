import { Box, IconButton, ListItemText } from '@mui/material';
import React, { Fragment, useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import AppContext, { isTrack } from '../../../context/AppContext';
import { Add, Delete, EditLocationAltOutlined } from '@mui/icons-material';
import MarkerOptions, { resolvePoiIconKey } from '../../../map/markers/MarkerOptions';
import FavoriteName from './structure/FavoriteName';
import FavoriteAddress from './structure/FavoriteAddress';
import FavoriteDescription from './structure/FavoriteDescription';
import DescriptionPanel from './structure/DescriptionPanel';
import ChangeLocationPanel from './structure/ChangeLocationPanel';
import { hideMarkersUnderPin } from '../../../map/util/MarkerSelectionService';
import FavoriteGroup from './structure/FavoriteGroup';
import FavoriteShape from './structure/FavoriteShape';
import IconSelectionPanel from './structure/IconSelectionPanel';
import ColorSelectionPanel from './structure/ColorSelectionPanel';
import WptIconPreview, { getShapeSvg } from './structure/WptIconPreview';
import FavoritesManager, {
    DEFAULT_FAV_FILE_NAME,
    DEFAULT_GROUP_NAME_POINTS_GROUPS,
    findSelectedWpt,
    getFavPointsGroupKey,
    openFavoriteObj,
    resolveGroupAppearance,
    updateFavoriteGroups,
} from '../../../manager/FavoritesManager';
import FavoriteHelper from './FavoriteHelper';
import DeleteWptDialog from '../../../dialogs/favorites/DeleteWptDialog';
import ExitWithoutSavingDialog from '../../../dialogs/favorites/ExitWithoutSavingDialog';
import useExitGuard from '../../../util/hooks/useExitGuard';
import { useBlocker } from 'react-router-dom';
import { ADDRESS_NOT_FOUND } from '../wpt/WptDetails';
import {
    cleanShortDescriptions,
    FINAL_POI_ICON_NAME,
    getShortDescriptionLang,
    getShortDescriptions,
    isShortDescriptionTag,
    MARKER_INTERNAL_KEYS,
    WEB_POI_PREFIX,
    WEB_PREFIX,
} from '../wpt/WptTagsProvider';
import TracksManager from '../../../manager/track/TracksManager';
import { createPointId, findWptIndex, updateWpt } from '../../../manager/track/TrackOperations';
import { saveTrackToLocalStorage } from '../../../context/LocalTrackStorage';
import { getUniqFileId, MENU_INFO_OPEN_SIZE } from '../../../manager/GlobalManager';
import HeaderWithUnderline from '../../../frame/components/header/HeaderWithUnderline';
import PrimaryBtn from '../../../frame/components/btns/PrimaryBtn';
import DefaultItem from '../../../frame/components/items/DefaultItem';
import SimpleItemWithRightIcon from '../../../frame/components/items/SimpleItemWithRightIcon';
import SubTitleMenu from '../../../frame/components/titles/SubTitleMenu';
import styles from './wptEditPanel.module.css';
import isEmpty from 'lodash-es/isEmpty';
import L from 'leaflet';
import isEqual from 'lodash-es/isEqual';
import { htmlToText } from '../../../frame/components/editor/htmlUtils';
import { getLanguageName } from '../../../util/LanguageDisplayName';
import ThickDivider from '../../../frame/components/dividers/ThickDivider';
import DividerWithMargin from '../../../frame/components/dividers/DividerWithMargin';
import ColorBlock from '../../../frame/components/other/ColorBlock';
import OverlayLinearProgress from '../../../frame/components/progress/OverlayLinearProgress';
import { getIconNameForPoiType } from '../../../manager/PoiManager';

const PANEL_CONTENT_WIDTH = 320;
const APPEARANCE_PREVIEW_SIZE = 36;

export default function WptEditPanel({ setShowInfoBlock }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();

    const editWpt = ctx.addFavorite?.editWpt ?? null;
    const poi = ctx.addFavorite?.poi ?? null;

    const isEditMode = editWpt !== null;
    const isAddMode = !isEditMode;

    const isPoi = isAddMode && poi !== null;

    const isAddTrackWpt = isAddMode && !isPoi && !!ctx.addFavorite?.editTrack;
    const isEditTrackWpt = isEditMode && (editWpt.trackWpt || !!ctx.addFavorite?.editTrack);
    const isTrackWpt = isAddTrackWpt || isEditTrackWpt;

    const useSelected = !isEmpty(ctx.selectedGpxFile);

    const openedAddress = editWpt?.address ?? ctx.addFavorite?.address;
    const formAddress = getFormAddress(openedAddress);

    const [favoriteName, setFavoriteName] = useState(editWpt?.name ?? '');
    const [initialName, setInitialName] = useState(editWpt?.name ?? '');
    const [favoriteAddress, setFavoriteAddress] = useState(formAddress);
    const [initialAddress, setInitialAddress] = useState(formAddress);
    const [favoriteDescription, setFavoriteDescription] = useState(editWpt?.desc ?? '');
    const [initialDescription] = useState(editWpt?.desc ?? '');
    const [initialShortDescriptions] = useState(() =>
        isEditMode
            ? getShortDescriptions(editWpt.point?.ext?.extensions)
            : cleanShortDescriptions({
                  ...getShortDescriptions(poi?.options ?? poi?.properties),
                  ...ctx.addFavorite?.shortDescriptions,
              })
    );
    const [shortDescriptions, setShortDescriptions] = useState(initialShortDescriptions);
    const [addAddress, setAddAddress] = useState(isEditMode || isPoi || (isAddMode && !isAddTrackWpt));
    const [activePanel, setActivePanel] = useState(null); // null | 'description' | 'icon' | 'color' | short description tag
    const [favoriteGroup, setFavoriteGroup] = useState(null);
    const [favoriteIcon, setFavoriteIcon] = useState(
        editWpt?.icon ?? getPoiIcon(poi) ?? MarkerOptions.DEFAULT_WPT_ICON
    );
    const [favoriteColor, setFavoriteColor] = useState(editWpt?.color ?? MarkerOptions.DEFAULT_WPT_COLOR);
    const [favoriteShape, setFavoriteShape] = useState(
        editWpt?.background ?? MarkerOptions.BACKGROUND_WPT_SHAPE_CIRCLE
    );
    const [manualAppearance, setManualAppearance] = useState({ icon: false, color: false, shape: false });
    const [errorName, setErrorName] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [process, setProcess] = useState(false);
    const [latLon, setLatLon] = useState(null);
    const [deleteWptDialogOpen, setDeleteWptDialogOpen] = useState(false);

    const shortDescriptionsChanged = !isEqual(shortDescriptions, initialShortDescriptions);

    // Change location: the stored place of the point being edited (favorites only; track waypoints are a follow-up)
    const savedLatLon =
        isEditMode && !isEditTrackWpt
            ? { lat: Number(editWpt.latlon?.lat ?? editWpt.lat), lon: Number(editWpt.latlon?.lon ?? editWpt.lon) }
            : null;
    const filledShortDescriptions = Object.fromEntries(
        Object.entries(shortDescriptions).filter(([, value]) => htmlToText(value))
    );

    const hasEditChanges =
        favoriteName !== (editWpt?.name ?? '') ||
        favoriteDescription !== (editWpt?.desc ?? '') ||
        favoriteAddress !== formAddress ||
        (favoriteGroup !== null && favoriteGroup.id !== editWpt?.groupId) ||
        favoriteIcon !== (editWpt?.icon ?? MarkerOptions.DEFAULT_WPT_ICON) ||
        favoriteColor !== (editWpt?.color ?? MarkerOptions.DEFAULT_WPT_COLOR) ||
        favoriteShape !== (editWpt?.background ?? MarkerOptions.BACKGROUND_WPT_SHAPE_CIRCLE) ||
        shortDescriptionsChanged;

    const hasAddChanges =
        favoriteName !== initialName ||
        favoriteDescription !== initialDescription ||
        favoriteAddress !== initialAddress ||
        shortDescriptionsChanged;

    const hasChanges = isEditMode ? hasEditChanges : hasAddChanges;

    const { guardAction, dialog } = useExitGuard({
        hasChanges,
        renderDialog: ({ onKeepEditing, onExit }) => (
            <ExitWithoutSavingDialog open={true} onKeepEditing={onKeepEditing} onExit={onExit} />
        ),
        register: (guard) => ctx.setExitGuards((prev) => ({ ...prev, wptEdit: guard ?? undefined })),
    });
    const blocker = useBlocker(hasChanges);

    useEffect(() => {
        ctx.setAddFavorite((prev) => ({
            ...prev,
            panRequest: { key: Date.now(), infoBlockWidthPx: MENU_INFO_OPEN_SIZE },
        }));

        if (!isTrackWpt) {
            const categoryName = isEditMode
                ? (editWpt?.category ?? FavoritesManager.DEFAULT_GROUP_NAME)
                : ctx.wptRecents.groups[0];
            const group = categoryName ? findFavoriteGroup(categoryName) : null;
            if (group) setFavoriteGroup(group);
            if (isAddMode) applyGroupAppearance(group);
        } else if (isAddTrackWpt) {
            applyGroupAppearance(null);
        }
        // Remove the preview marker when this panel instance unmounts.
        const myOpenKey = ctx.addFavorite?.openKey;
        return () => {
            ctx.setChangeLocation(null);
            ctx.setAddFavorite((prev) => {
                if (!prev || prev.openKey !== myOpenKey) return prev;
                return { ...prev, location: null, previewAppearance: null };
            });
        };
    }, []);

    useEffect(() => {
        if (isEditMode) {
            setLatLon({
                lat: editWpt.latlon?.lat ?? editWpt.lat,
                lon: editWpt.latlon?.lon ?? editWpt.lon,
            });
        } else if (ctx.addFavorite?.location) {
            setLatLon({
                lat: ctx.addFavorite.location.lat.toFixed(7),
                lon: ctx.addFavorite.location.lng.toFixed(7),
            });
        }
        // only when another point is opened: other addFavorite updates (preview, pan, Change location)
        // must not reset a location picked with Change location
    }, [ctx.addFavorite?.editWpt, ctx.addFavorite?.location]);

    useEffect(() => {
        ctx.setAddFavorite((prev) => ({
            ...prev,
            previewAppearance: { color: favoriteColor, icon: favoriteIcon, background: favoriteShape },
        }));
    }, [favoriteColor, favoriteIcon, favoriteShape]);

    // location: { lat, lon, address } from Change location, saved together with the form
    async function save(location = null) {
        setSubmitted(true);
        if (!favoriteName?.trim()) return;
        setProcess(true);
        if (isEditMode) {
            if (isEditTrackWpt) {
                saveEditTrackWpt();
            } else {
                await saveEditFavorite(location);
            }
        } else if (isAddTrackWpt) {
            saveNewTrackWpt();
        } else {
            const saved = await saveNewFavorite();
            if (saved) {
                await updateGroupMarkers(saved.res, saved.selectedGroup);
                setProcess(false);
                if (isPoi) {
                    closePanel();
                } else {
                    openSavedFavoriteDetails(saved);
                }
            }
        }
        const groupName = favoriteGroup?.name ?? FavoritesManager.DEFAULT_GROUP_NAME;
        ctx.setWptRecents((prev) => ({
            icons: new Set([favoriteIcon, ...prev.icons]),
            groups: [groupName, ...prev.groups.filter((g) => g !== groupName)],
        }));
    }

    function excludePoiTags(tag) {
        return (
            tag.startsWith(WEB_PREFIX) ||
            tag.startsWith(WEB_POI_PREFIX) ||
            MARKER_INTERNAL_KEYS.includes(tag) ||
            tag === 'name' ||
            tag === 'color' ||
            tag === 'background' ||
            tag === 'category' ||
            tag === 'lat' ||
            tag === 'lon' ||
            tag === 'desc' ||
            tag === 'address' ||
            isShortDescriptionTag(tag)
        );
    }

    // Add new regular favorite (or from POI)
    async function saveNewFavorite() {
        let selectedGroup = findFavoriteGroup(favoriteGroup?.name);
        if (!selectedGroup) {
            selectedGroup = {
                name: FavoritesManager.DEFAULT_GROUP_NAME,
                file: {
                    name: DEFAULT_FAV_FILE_NAME,
                    type: FavoritesManager.FAVORITE_FILE_TYPE,
                },
            };
        }
        let ext = null;
        if (isPoi) {
            const poiData = poi.options ?? poi.properties;
            if (poiData) {
                const filteredOptions = Object.entries(poiData)
                    .filter(([key]) => !excludePoiTags(key))
                    .reduce((obj, [key, value]) => ({ ...obj, [key]: value }), {});
                ext = { extensions: { ...filteredOptions, ...filledShortDescriptions } };
            }
        }
        const favorite = selectedGroup
            ? {
                  name: favoriteName,
                  address: favoriteAddress === '' ? null : favoriteAddress,
                  desc: favoriteDescription === '' ? null : favoriteDescription,
                  color: favoriteColor,
                  background: favoriteShape,
                  icon: favoriteIcon,
                  category: getCategoryName(selectedGroup.name),
                  lat: latLon.lat,
                  lon: latLon.lon,
                  ext,
              }
            : null;

        const res = await FavoritesManager.addFavorite(favorite, selectedGroup, ctx);
        if (!res) {
            setProcess(false);
            return null;
        }

        return { res, selectedGroup };
    }

    // Add new waypoint to a track
    function saveNewTrackWpt() {
        const selectedGroup = favoriteGroup ?? { name: FavoritesManager.DEFAULT_GROUP_NAME };
        const favorite = {
            name: favoriteName,
            address: favoriteAddress === '' ? null : favoriteAddress,
            desc: favoriteDescription === '' ? null : favoriteDescription,
            color: favoriteColor,
            background: favoriteShape,
            icon: favoriteIcon,
            category: getCategoryName(selectedGroup.name),
            lat: latLon.lat,
            lon: latLon.lon,
        };
        if (!ctx.selectedGpxFile.wpts) {
            ctx.selectedGpxFile.wpts = [];
        }
        if (!ctx.selectedGpxFile.pointsGroups) {
            ctx.selectedGpxFile.pointsGroups = {};
        }
        ctx.selectedGpxFile.wpts.push({ ...favorite, wptId: createPointId() });
        if (ctx.createTrack) {
            prepareLocalTrack();
        }
        if (favorite.category === null) {
            if (!ctx.selectedGpxFile.pointsGroups[DEFAULT_GROUP_NAME_POINTS_GROUPS]) {
                ctx.selectedGpxFile.pointsGroups[DEFAULT_GROUP_NAME_POINTS_GROUPS] = {
                    name: DEFAULT_GROUP_NAME_POINTS_GROUPS,
                    iconName: MarkerOptions.DEFAULT_WPT_ICON,
                    backgroundType: MarkerOptions.BACKGROUND_WPT_SHAPE_CIRCLE,
                    color: MarkerOptions.DEFAULT_WPT_COLOR,
                    points: [],
                };
            }
            ctx.selectedGpxFile.pointsGroups[DEFAULT_GROUP_NAME_POINTS_GROUPS].points.push(favorite);
        } else {
            ctx.selectedGpxFile.pointsGroups[favorite.category].points.push(favorite);
        }
        ctx.selectedGpxFile.updateLayers = true;
        ctx.selectedGpxFile.wptChangedFlag = (ctx.selectedGpxFile.wptChangedFlag || 0) + 1;
        ctx.setSelectedGpxFile({ ...ctx.selectedGpxFile });
        if (ctx.createTrack) {
            ctx.trackState.update = true;
            ctx.setTrackState({ ...ctx.trackState });
        }
        setProcess(false);
        closePanel();
    }

    function prepareLocalTrack() {
        if (!ctx.selectedGpxFile?.name) {
            ctx.setRoutingErrorMsg('⚠️ Cannot save nameless local track.');
            return;
        }
        const ind = ctx.localTracks.findIndex((t) => t?.name === ctx.selectedGpxFile?.name);
        if (ind === -1) {
            TracksManager.prepareTrack(ctx.selectedGpxFile);
            ctx.localTracks.push(ctx.selectedGpxFile);
        }
        saveTrackToLocalStorage({ ctx, track: ctx.selectedGpxFile });
        ctx.setSelectedGpxFile({ ...ctx.selectedGpxFile });
        ctx.setLocalTracks([...ctx.localTracks]);
    }

    // Edit existing regular favorite
    async function saveEditFavorite(location = null) {
        const selectedGroupId = favoriteGroup !== null ? favoriteGroup.id : editWpt.groupId;
        const oldGroupId = useSelected ? ctx.selectedGpxFile.id : editWpt.groupId;
        const selectedGroupName = favoriteGroup !== null ? favoriteGroup.name : editWpt.category;
        const oldGroupName = useSelected ? ctx.selectedGpxFile.file.name : editWpt.group.file.name;

        const currentWpt = getCurrentWpt(selectedGroupName, location);
        if (!currentWpt) {
            setProcess(false);
            return;
        }
        const arrWpt = useSelected ? ctx.selectedGpxFile.trackData?.wpts : ctx.favorites.mapObjs[oldGroupId].wpts;

        const newGroup = ctx.favorites.groups.find((g) => g.id === selectedGroupId);
        const oldGroup = ctx.favorites.groups.find((g) => g.id === oldGroupId);
        const wptName = useSelected ? ctx.selectedGpxFile.name : editWpt.name;

        const result = await FavoritesManager.updateFavorite(
            currentWpt,
            wptName,
            oldGroupName,
            newGroup.file.name,
            oldGroup.updatetimems,
            newGroup.updatetimems,
            arrWpt.indexOf(currentWpt)
        );

        if (result) {
            if (location) {
                movePinTo({ lat: location.lat, lng: location.lon });
            }
            updateFavoriteGroups({ result, selectedGroupId, oldGroupId, ctx, useSelected, favoriteName });
            setProcess(false);
            closePanel();
        }
    }

    // Edit existing track waypoint
    function saveEditTrackWpt() {
        const selectedGroupName = favoriteGroup === null ? editWpt.category : favoriteGroup.name;
        const ind = findWptIndex(ctx.selectedGpxFile.wpts, editWpt.wptId);
        if (ind !== -1) {
            ctx.selectedGpxFile.wpts = updateWpt(ctx.selectedGpxFile.wpts, ind, {
                name: favoriteName,
                address: favoriteAddress === '' ? null : favoriteAddress,
                desc: favoriteDescription === '' ? null : favoriteDescription,
                color: favoriteColor,
                background: favoriteShape,
                icon: favoriteIcon,
                category: getCategoryName(selectedGroupName),
                lat: editWpt.latlon?.lat ?? editWpt.lat,
                lon: editWpt.latlon?.lon ?? editWpt.lon,
                ...(shortDescriptionsChanged && {
                    ext: withShortDescriptions(ctx.selectedGpxFile.wpts[ind].ext, filledShortDescriptions),
                }),
            });
        }
        ctx.selectedGpxFile.wptChangedFlag = (ctx.selectedGpxFile.wptChangedFlag || 0) + 1;
        ctx.selectedGpxFile.updateLayers = true;
        ctx.setSelectedGpxFile({ ...ctx.selectedGpxFile });

        const newWpt = ctx.selectedGpxFile.wpts[ind];
        newWpt.mapObj = editWpt.mapObj;
        ctx.setSelectedWpt({ trackWpt: true, trackData: ctx.selectedGpxFile.trackData, ...newWpt, id: editWpt.id });
        ctx.setPointContextMenu({});

        setProcess(false);
        closePanel();
    }

    function getCurrentWpt(selectedGroupName, location = null) {
        const group = useSelected ? ctx.selectedGpxFile.trackData : ctx.favorites.mapObjs[editWpt.group?.id];
        const wpts = group?.wpts ?? ctx.selectedGpxFile.wpts;
        const w = findSelectedWpt(editWpt, wpts);
        if (w) {
            w.name = favoriteName;
            w.address = favoriteAddress === '' ? null : favoriteAddress;
            w.desc = favoriteDescription === '' ? null : favoriteDescription;
            w.color = favoriteColor;
            w.background = favoriteShape;
            w.icon = favoriteIcon;
            w.category = selectedGroupName !== FavoritesManager.DEFAULT_GROUP_NAME ? selectedGroupName : null;
            if (location) {
                w.lat = location.lat;
                w.lon = location.lon;
                if (location.address) {
                    w.address = location.address;
                }
            }
            if (shortDescriptionsChanged) {
                w.ext = withShortDescriptions(w.ext, filledShortDescriptions);
            }
        }

        return w ?? null;
    }

    function getCategoryName(selectedGroupName) {
        return selectedGroupName !== FavoritesManager.DEFAULT_GROUP_NAME ? selectedGroupName : null;
    }

    function closePanel() {
        if (!isTrackWpt && (isAddMode || (isEditMode && !ctx.selectedWpt))) {
            ctx.setCloseMapObj(true);
            setShowInfoBlock(false);
        }
        ctx.setAddFavorite((prev) => ({
            ...prev,
            add: false,
            location: null,
            poi: null,
            editTrack: false,
            editWpt: null,
            previewAppearance: null,
        }));
        // In case of track waypoint, we need to update info block to show new/edited waypoint details
        if (isTrackWpt) {
            ctx.setUpdateInfoBlock(true);
        }
    }

    async function updateGroupMarkers(result, selectedGroup) {
        const key = selectedGroup.id ?? getUniqFileId(selectedGroup.file);
        if (!ctx.favorites.mapObjs[key]) {
            ctx.favorites.mapObjs[key] = FavoriteHelper.createGroupObj(result, selectedGroup);
        } else {
            ctx.favorites.mapObjs[key] = FavoriteHelper.updateGroupObj(ctx.favorites.mapObjs[key], result);
        }
        ctx.favorites = FavoriteHelper.updateSelectedGroup({
            favorites: ctx.favorites,
            selectedGroupName: selectedGroup.name,
            result,
            id: key,
        });
        if (!isTrack(ctx) && isEditMode) {
            ctx.selectedGpxFile.mapObj = true;
            FavoriteHelper.updateSelectedFile({ ctx, result, favoriteName, selectedGroup, deleted: false });
        }
        ctx.setUpdateMarkers({ ...ctx.favorites });
        ctx.setFavorites({ ...ctx.favorites });
        setFavoriteGroup(ctx.favorites.mapObjs[key]);
    }

    function openSavedFavoriteDetails({ selectedGroup }) {
        const key = selectedGroup.id ?? getUniqFileId(selectedGroup.file);
        const wpts = ctx.favorites.mapObjs[key]?.wpts ?? [];

        const newGpxFile = {
            trackData: { ...ctx.favorites.mapObjs[key] },
            file: selectedGroup.file,
            markerCurrent: {
                name: favoriteName,
                point: wpts.at(-1),
                pointIndex: wpts.length - 1,
                iconName: favoriteIcon,
                color: favoriteColor,
                background: favoriteShape,
                groupId: key,
            },
            name: favoriteName,
            nameGroup: selectedGroup.name,
            id: key,
            mapObj: true,
        };

        openFavoriteObj({ ctx, favoriteObj: newGpxFile });

        // Clear state
        ctx.setAddFavorite((prev) => ({
            ...prev,
            add: false,
            location: null,
            poi: null,
            editTrack: false,
            editWpt: null,
            previewAppearance: null,
        }));

        ctx.setInfoBlockWidth(MENU_INFO_OPEN_SIZE + 'px');
    }

    function findFavoriteGroup(name = FavoritesManager.DEFAULT_GROUP_NAME) {
        return ctx.favorites.groups?.find((g) => g.name === name);
    }

    function groupHasSameWpt() {
        if (isEditMode || isTrackWpt) {
            return false;
        }
        const selectedGroup = favoriteGroup ?? findFavoriteGroup();
        if (!selectedGroup) return false;
        const groupName = getFavPointsGroupKey(selectedGroup);
        const points = selectedGroup.pointsGroups?.[groupName]?.points || [];

        return points.some(
            (point) =>
                point.name === favoriteName &&
                point.lat === parseFloat(parseFloat(latLon?.lat).toFixed(5)) &&
                point.lon === parseFloat(parseFloat(latLon?.lon).toFixed(5))
        );
    }

    function closeActivePanel() {
        togglePanel(activePanel);
    }

    function togglePanel(panel) {
        if (activePanel === 'location') {
            closeChangeLocation();
        }
        const next = activePanel === panel ? null : panel;
        setActivePanel(next);
        const infoBlockWidthPx = next !== null ? MENU_INFO_OPEN_SIZE * 2 : MENU_INFO_OPEN_SIZE;
        ctx.setAddFavorite((prev) => ({ ...prev, panRequest: { key: Date.now(), infoBlockWidthPx } }));
    }

    function handleClose() {
        guardAction(closePanel);
    }

    function movePinTo(ll) {
        const pin = ctx.selectedCreatedLayerRef?.current;
        if (!pin || !ll) return;
        pin.setLatLng(L.latLng(Number(ll.lat), Number(ll.lng ?? ll.lon)));
        if (pin._map) hideMarkersUnderPin(pin._map, ctx);
    }

    function openChangeLocation() {
        if (!latLon || activePanel === 'location') return;
        setActivePanel('location');
        ctx.setChangeLocation({
            start: { lat: Number(latLon.lat), lng: Number(latLon.lon) },
            infoBlockWidthPx: MENU_INFO_OPEN_SIZE,
            center: null,
        });
    }

    // back to the edit form, nothing changed: the point returns to the middle of the map
    function closeChangeLocation() {
        setActivePanel(null);
        ctx.setChangeLocation(null);
        ctx.setAddFavorite((prev) => ({
            ...prev,
            panRequest: { key: Date.now(), infoBlockWidthPx: MENU_INFO_OPEN_SIZE },
        }));
    }

    // Apply saves the favorite at the map centre and leaves Edit
    async function applyChangeLocation(center, newAddress) {
        await save({
            lat: Number(center.lat.toFixed(7)),
            lon: Number(center.lng.toFixed(7)),
            address: newAddress,
        });
    }

    function selectFavoriteGroup(group) {
        setFavoriteGroup(group);
        if (isAddMode) applyGroupAppearance(group);
    }

    function applyGroupAppearance(group) {
        const appearance = getGroupAppearance(group);
        if (!manualAppearance.icon) {
            const groupIcon = resolvePoiIconKey(appearance.icon) ?? MarkerOptions.DEFAULT_WPT_ICON;
            setFavoriteIcon(groupIcon === MarkerOptions.DEFAULT_WPT_ICON ? (getPoiIcon(poi) ?? groupIcon) : groupIcon);
        }
        if (!manualAppearance.color) setFavoriteColor(appearance.color);
        if (!manualAppearance.shape) setFavoriteShape(appearance.background);
    }

    function getGroupAppearance(group) {
        if (isTrackWpt) {
            return resolveGroupAppearance(
                group ?? ctx.selectedGpxFile?.pointsGroups?.[DEFAULT_GROUP_NAME_POINTS_GROUPS]
            );
        }
        const selectedGroup = group ?? findFavoriteGroup();

        return resolveGroupAppearance(selectedGroup?.pointsGroups?.[getFavPointsGroupKey(selectedGroup)]);
    }

    function setByUser(key, setValue) {
        return (value) => {
            setValue(value);
            setManualAppearance((prev) => ({ ...prev, [key]: true }));
        };
    }

    const activeShortDescriptionKey = activePanel && isShortDescriptionTag(activePanel) ? activePanel : null;
    const visibleShortDescriptions = Object.entries(shortDescriptions).filter(
        ([key]) => key in filledShortDescriptions || key === activeShortDescriptionKey
    );

    function updateShortDescription(key, html) {
        setShortDescriptions((prev) => ({ ...prev, [key]: html }));
    }

    function getShortDescriptionTitle(key) {
        if (visibleShortDescriptions.length < 2) return t('web:wiki_description');
        const lang = getShortDescriptionLang(key);

        return t('web:wiki_description_lang', {
            lang: t(`lang_${lang}`, { defaultValue: getLanguageName(lang) }),
        });
    }

    const groups = isTrackWpt ? ctx.selectedGpxFile?.pointsGroups : ctx.favorites.groups;
    const defaultGroup = isAddTrackWpt
        ? DEFAULT_GROUP_NAME_POINTS_GROUPS
        : isEditMode
          ? (editWpt.category ?? FavoritesManager.DEFAULT_GROUP_NAME)
          : FavoritesManager.DEFAULT_GROUP_NAME;
    const title = isEditMode
        ? isEditTrackWpt
            ? t('web:edit_waypoint')
            : t('web:edit_favorite')
        : isAddTrackWpt
          ? t('web:add_waypoint')
          : t('web:add_favorite');

    return (
        <>
            {dialog}
            {blocker.state === 'blocked' && (
                <ExitWithoutSavingDialog
                    open={true}
                    onKeepEditing={() => blocker.reset()}
                    onExit={() => {
                        closePanel();
                        blocker.proceed();
                    }}
                />
            )}
            {activePanel === 'description' && (
                <DescriptionPanel
                    description={favoriteDescription}
                    setDescription={setFavoriteDescription}
                    onClose={closeActivePanel}
                />
            )}
            {activeShortDescriptionKey && (
                <DescriptionPanel
                    key={activeShortDescriptionKey}
                    title={getShortDescriptionTitle(activeShortDescriptionKey)}
                    description={shortDescriptions[activeShortDescriptionKey]}
                    setDescription={(html) => updateShortDescription(activeShortDescriptionKey, html)}
                    onClose={closeActivePanel}
                />
            )}
            {activePanel === 'icon' && (
                <IconSelectionPanel
                    selectedIcon={favoriteIcon}
                    setSelectedIcon={setByUser('icon', setFavoriteIcon)}
                    selectedGpxFile={ctx.selectedGpxFile}
                    add={!isEditMode}
                    onClose={closeActivePanel}
                />
            )}
            {activePanel === 'color' && (
                <ColorSelectionPanel
                    selectedColor={favoriteColor}
                    setSelectedColor={setByUser('color', setFavoriteColor)}
                    favoriteShape={favoriteShape}
                    onClose={closeActivePanel}
                />
            )}
            {activePanel === 'location' ? (
                <ChangeLocationPanel
                    savedLatLon={savedLatLon}
                    process={process}
                    onApply={applyChangeLocation}
                    onCancel={closeChangeLocation}
                />
            ) : (
                <Box className={styles.panel}>
                    {process && <OverlayLinearProgress />}
                    <HeaderWithUnderline
                        title={title}
                        onClose={handleClose}
                        showBackButton={isEditMode}
                        appBarProps={{ id: isEditMode ? 'se-back-edit-wpt-panel' : 'se-close-add-wpt-panel' }}
                        rightContent={
                            <Box className={styles.saveAction}>
                                <PrimaryBtn
                                    id={isEditMode ? 'se-edit-fav-item-submit' : 'se-add-fav-btn'}
                                    text={t('web:shared_string_save')}
                                    disabled={errorName || groupHasSameWpt()}
                                    action={save}
                                />
                            </Box>
                        }
                    />
                    <Box id={isEditMode ? 'se-edit-fav-dialog' : 'se-add-fav-dialog'} className={styles.content}>
                        <Box className={styles.fields}>
                            <FavoriteName
                                favoriteName={favoriteName}
                                setFavoriteName={setFavoriteName}
                                onAutoFill={isAddMode ? setInitialName : undefined}
                                favoriteGroup={favoriteGroup}
                                favorite={isEditMode ? editWpt : undefined}
                                setErrorName={setErrorName}
                                submitted={submitted}
                            />
                            {!addAddress && (
                                <ListItemText sx={{ maxWidth: `${PANEL_CONTENT_WIDTH}px` }}>
                                    <IconButton
                                        id={'se-add-fav-add-address-btn'}
                                        sx={{ mt: -1 }}
                                        onClick={() => setAddAddress(true)}
                                    >
                                        <Add />
                                    </IconButton>
                                    {t('web:fav_add_address')}
                                </ListItemText>
                            )}
                            {addAddress && (
                                <FavoriteAddress
                                    favoriteAddress={favoriteAddress}
                                    setFavoriteAddress={setFavoriteAddress}
                                    onAutoFill={setInitialAddress}
                                    latLon={isAddMode ? latLon : null}
                                    searchOnOpen={openedAddress !== ADDRESS_NOT_FOUND}
                                />
                            )}
                        </Box>
                        {savedLatLon && latLon && (
                            <>
                                <ThickDivider mt={0} mb={0} />
                                <DefaultItem
                                    id="se-edit-fav-change-location"
                                    icon={<EditLocationAltOutlined sx={{ color: '#237BFF' }} />}
                                    name={t('web:change_location')}
                                    additionalInfo={`${Number(latLon.lat).toFixed(6)}, ${Number(latLon.lon).toFixed(6)}`}
                                    onClick={openChangeLocation}
                                />
                            </>
                        )}
                        <ThickDivider />
                        <FavoriteDescription
                            favoriteDescription={favoriteDescription}
                            onClick={() => togglePanel('description')}
                        />
                        {!isTrackWpt &&
                            visibleShortDescriptions.map(([key, value]) => (
                                <Fragment key={key}>
                                    <ThickDivider />
                                    <FavoriteDescription
                                        id={`se-edit-fav-short-desc-${getShortDescriptionLang(key)}`}
                                        title={getShortDescriptionTitle(key)}
                                        favoriteDescription={value}
                                        onClick={() => togglePanel(key)}
                                    />
                                </Fragment>
                            ))}
                        <ThickDivider />
                        <FavoriteGroup
                            favoriteGroup={favoriteGroup}
                            setFavoriteGroup={selectFavoriteGroup}
                            defaultGroup={defaultGroup}
                            isTrackWpt={isTrackWpt}
                        />
                        <ThickDivider mt={0} mb={0} />
                        <SubTitleMenu text={t('shared_string_appearance')} />
                        <SimpleItemWithRightIcon
                            id="se-fav-icon-row"
                            name={t('web:wpt_appearance_icon_label')}
                            onClick={() => togglePanel('icon')}
                            rightIcon={
                                <WptIconPreview
                                    icon={favoriteIcon}
                                    color={favoriteColor}
                                    shape={favoriteShape}
                                    size={APPEARANCE_PREVIEW_SIZE}
                                />
                            }
                        />
                        <DividerWithMargin margin={'16px'} />
                        <SimpleItemWithRightIcon
                            id="se-fav-color-row"
                            name={t('web:wpt_appearance_color_label')}
                            onClick={() => togglePanel('color')}
                            rightIcon={
                                <Box
                                    sx={{ width: APPEARANCE_PREVIEW_SIZE, height: APPEARANCE_PREVIEW_SIZE }}
                                    dangerouslySetInnerHTML={{
                                        __html: getShapeSvg(favoriteShape, favoriteColor, APPEARANCE_PREVIEW_SIZE),
                                    }}
                                />
                            }
                        />
                        <DividerWithMargin margin={'16px'} />
                        <FavoriteShape
                            favoriteShape={favoriteShape}
                            setFavoriteShape={setByUser('shape', setFavoriteShape)}
                        />
                        {isEditMode && !isEditTrackWpt && (
                            <>
                                <ThickDivider mt={0} mb={0} />
                                <DefaultItem
                                    id={'se-delete-fav-item'}
                                    icon={<Delete sx={{ color: 'error.main' }} />}
                                    name={t('web:remove_favorite')}
                                    onClick={() => setDeleteWptDialogOpen(true)}
                                />
                                {deleteWptDialogOpen && (
                                    <DeleteWptDialog
                                        dialogOpen={deleteWptDialogOpen}
                                        setDialogOpen={setDeleteWptDialogOpen}
                                        wpt={editWpt}
                                    />
                                )}
                            </>
                        )}
                        <ColorBlock color={'#f0f0f0'} />
                    </Box>
                </Box>
            )}
        </>
    );
}

function withShortDescriptions(ext, shortDescriptions) {
    return { ...ext, extensions: replaceShortDescriptions(ext?.extensions, shortDescriptions) };
}

function replaceShortDescriptions(extensions, shortDescriptions) {
    const otherTags = Object.entries(extensions ?? {}).filter(([key]) => !isShortDescriptionTag(key));

    return { ...Object.fromEntries(otherTags), ...shortDescriptions };
}

function getFormAddress(address) {
    return address === ADDRESS_NOT_FOUND ? '' : (address ?? '');
}

// search icons (house, location) have no mx_*.svg for a favorite marker
function getPoiIcon(poi) {
    return getIconNameForPoiType({ iconName: poi?.options?.[FINAL_POI_ICON_NAME], useDefault: false });
}
