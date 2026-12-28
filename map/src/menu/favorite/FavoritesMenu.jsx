import React, { useContext, useEffect, useMemo, useState } from 'react';
import AppContext, {
    FAVORITES_URL_PARAM_FOLDER,
    FAVORITES_URL_PARAM_SHARE,
    OBJECT_TYPE_FAVORITE,
} from '../../context/AppContext';
import FavoriteGroup from './FavoriteGroup';
import { DEFAULT_FAV_GROUP_NAME, findOpenedFavGroup, HIDDEN_TRUE } from '../../manager/FavoritesManager';
import Empty from '../errors/Empty';
import { Box } from '@mui/material';
import OverlayLinearProgress from '../../frame/components/progress/OverlayLinearProgress';
import GroupHeader from '../actions/GroupHeader';
import { useWindowSize } from '../../util/hooks/useWindowSize';
import { useElementHeight } from '../../util/hooks/useElementHeight';
import { useUpdateQueryParam } from '../../util/hooks/menu/useUpdateQueryParam';
import VirtualizedList from '../../frame/components/VirtualizedList';
import gStyles from '../gstylesmenu.module.css';
import isEmpty from 'lodash-es/isEmpty';
import Loading from '../errors/Loading';
import { byTime, doSort, migrateFavoriteSortKeys } from '../actions/SortActions';
import SharedFolder from '../components/SharedFolder';
import SharedByMeItem from '../share/SharedByMeItem';
import SharedByMeFolder from '../share/SharedByMeFolder';
import { countPendingRequests, getShareFileInfo, sortByPendingRequests } from '../../manager/ShareManager';
import { getShare } from '../../manager/track/TracksManager';
import LoginContext from '../../context/LoginContext';
import { useTranslation } from 'react-i18next';
import FavoriteGroupFolder from './FavoriteGroupFolder';
import { SHARE_TYPE } from '../share/shareConstants';
import PinnedFavoriteGroups from './PinnedFavoriteGroups';
import { useSearchParams, useLocation } from 'react-router-dom';
import { FAVORITES_URL, HEADER_SIZE, INFO_MENU_URL, MAIN_URL_WITH_SLASH } from '../../manager/GlobalManager';

export default function FavoritesMenu() {
    const ctx = useContext(AppContext);
    const ltx = useContext(LoginContext);

    const { t } = useTranslation();
    const location = useLocation();
    const [searchParams] = useSearchParams();
    const { updateQueryParam } = useUpdateQueryParam();

    const [, height] = useWindowSize();
    const [listContainerRef, listHeight] = useElementHeight();
    const [sortGroups, setSortGroups] = useState([]);

    const [openSharedFolder, setOpenSharedFolder] = useState(false);

    const [showListReady, setShowListReady] = useState(false);

    const sharedFolder = useMemo(
        () => ({ files: ctx.favorites?.groups?.filter((g) => g.sharedWithMe), type: SHARE_TYPE }),
        [ctx.favorites?.groups]
    );

    const sharedByMe = useMemo(() => {
        const groups = (ctx.favorites?.groups ?? []).filter((g) => !g.sharedWithMe && g.file && getShare(g.file, ctx));
        return {
            groups: sortByPendingRequests(groups, (g) => g.file, ctx),
            pendingCount: countPendingRequests(
                groups.map((g) => g.file),
                ctx
            ),
        };
    }, [ctx.favorites?.groups, ctx.shareFilesCache, ctx.sharePendingCache]);

    const { pinnedGroups, unpinnedGroups } = useMemo(() => {
        let groups = null;
        if (sortGroups && sortGroups.length > 0) {
            groups = sortGroups;
        } else if (ctx.favorites?.groups?.length > 0) {
            groups = byTime(ctx.favorites.groups, true, false);
        }
        if (groups) {
            // remove shared with me groups from main list
            groups = groups.filter((g) => !g.sharedWithMe);
            const pinnedVisible = [];
            const pinnedHidden = [];
            const unpinnedVisible = [];
            const unpinnedHidden = [];

            groups.forEach((g) => {
                const isPinned = g.pinned;
                const isHidden = g.hidden === HIDDEN_TRUE;
                if (isPinned) {
                    if (isHidden) {
                        pinnedHidden.push(g);
                    } else {
                        pinnedVisible.push(g);
                    }
                } else {
                    if (isHidden) {
                        unpinnedHidden.push(g);
                    } else {
                        unpinnedVisible.push(g);
                    }
                }
            });
            const pinnedGroups = pinnedVisible.concat(pinnedHidden);
            const unpinnedGroups = unpinnedVisible.concat(unpinnedHidden);
            return { pinnedGroups, unpinnedGroups };
        }
        return { pinnedGroups: [], unpinnedGroups: [] };
    }, [ctx.favorites?.groups, sortGroups]);

    const groupRows = useMemo(
        () => [
            ...(pinnedGroups.length > 0
                ? [<PinnedFavoriteGroups key={'pinned-groups'} pinnedGroups={pinnedGroups} />]
                : []),
            ...unpinnedGroups.map((g, index) => <FavoriteGroup key={g.id ?? index} index={index} group={g} />),
        ],
        [pinnedGroups, unpinnedGroups]
    );

    useEffect(() => {
        if (ctx.selectedSort?.favorites?.[DEFAULT_FAV_GROUP_NAME]) {
            doSort({
                method: ctx.selectedSort.favorites[DEFAULT_FAV_GROUP_NAME],
                setSortGroups,
                groups: ctx.favorites.groups,
                favoriteGroup: DEFAULT_FAV_GROUP_NAME,
            });
        }
    }, [ctx.selectedSort?.favorites, ctx.favorites.groups]);

    useEffect(() => {
        const migratedSort = migrateFavoriteSortKeys(ctx.selectedSort, ctx.favorites.groups);
        if (migratedSort) {
            ctx.setSelectedSort(migratedSort);
        }
    }, [ctx.selectedSort?.favorites, ctx.selectedSort?.favoritesKeysVersion, ctx.favorites.groups]);

    useEffect(() => {
        if (location.pathname !== MAIN_URL_WITH_SLASH + FAVORITES_URL) return;
        const nextSearch = location.search || '';
        ctx.setPageParams((prev) => {
            if (prev?.[OBJECT_TYPE_FAVORITE] === nextSearch) return prev;
            return { ...prev, [OBJECT_TYPE_FAVORITE]: nextSearch };
        });
    }, [location.pathname, location.search]);

    const folderName = searchParams.get(FAVORITES_URL_PARAM_FOLDER);
    const openGroup = useMemo(
        () => findOpenedFavGroup(ctx.favorites?.groups, searchParams),
        [searchParams, ctx.favorites?.groups]
    );
    const isGroupMissing = !!folderName && !openGroup && !!ctx.favorites?.groups && !ctx.processingGroups;

    useEffect(() => {
        if (isGroupMissing) {
            updateQueryParam({
                key: FAVORITES_URL_PARAM_FOLDER,
                value: null,
                removeKeys: [FAVORITES_URL_PARAM_SHARE],
            });
        }
    }, [isGroupMissing, location]);

    useEffect(() => {
        if (isEmpty(sharedFolder.files)) {
            setOpenSharedFolder(false);
        }
    }, [sharedFolder]);

    // Until the URL is updated after returning, we show progress instead of flickering the list
    useEffect(() => {
        if (folderName || openGroup) {
            setShowListReady(false);
            return;
        }
        const t = setTimeout(() => setShowListReady(true), 400);
        return () => clearTimeout(t);
    }, [folderName, openGroup]);

    if (folderName && (ctx.processingGroups || !openGroup)) {
        return (
            <Box minWidth={ctx.infoBlockWidth} maxWidth={ctx.infoBlockWidth} sx={{ overflow: 'hidden' }}>
                {ltx.loginUser && (
                    <GroupHeader
                        type="favorites"
                        favoriteGroup={DEFAULT_FAV_GROUP_NAME}
                        setSortGroups={setSortGroups}
                    />
                )}
                <Loading />
            </Box>
        );
    }

    if (openGroup) {
        if (location.pathname.includes(INFO_MENU_URL)) {
            return (
                <Box minWidth={ctx.infoBlockWidth} maxWidth={ctx.infoBlockWidth} sx={{ overflow: 'hidden' }}>
                    <Loading />
                </Box>
            );
        }
        return <FavoriteGroupFolder folder={openGroup} smartf={openGroup.sharedWithMe ? sharedFolder : null} />;
    }

    if (openSharedFolder && !isEmpty(sharedFolder.files)) {
        return <FavoriteGroupFolder smartf={sharedFolder} onClose={() => setOpenSharedFolder(false)} />;
    }

    if (ctx.openSharedByMe === 'favorite' && sharedByMe.groups.length > 0) {
        return (
            <SharedByMeFolder
                rows={sharedByMe.groups.map((g, index) => (
                    <FavoriteGroup
                        key={'shared-by-me-' + g.id}
                        index={index}
                        group={g}
                        onOpen={() => getShareFileInfo({ file: g.file, ctx })}
                    />
                ))}
            />
        );
    }

    if (!showListReady) {
        return (
            <Box minWidth={ctx.infoBlockWidth} maxWidth={ctx.infoBlockWidth} sx={{ overflow: 'hidden' }}>
                {ltx.loginUser && (
                    <GroupHeader
                        type="favorites"
                        favoriteGroup={DEFAULT_FAV_GROUP_NAME}
                        setSortGroups={setSortGroups}
                    />
                )}
                <Loading />
            </Box>
        );
    }

    return (
        <>
            <Box
                className={gStyles.fixedColumn}
                minWidth={ctx.infoBlockWidth}
                maxWidth={ctx.infoBlockWidth}
                style={{ height: `${height - HEADER_SIZE}px` }}
            >
                {ltx.loginUser && (
                    <GroupHeader
                        type="favorites"
                        favoriteGroup={DEFAULT_FAV_GROUP_NAME}
                        setSortGroups={setSortGroups}
                    />
                )}
                {ctx.favLoading && <OverlayLinearProgress />}
                {!isEmpty(sharedFolder.files) && (
                    <SharedFolder
                        subtype={'favorite'}
                        files={sharedFolder.files}
                        onOpenFolder={() => setOpenSharedFolder(true)}
                    />
                )}
                {sharedByMe.groups.length > 0 && (
                    <SharedByMeItem
                        subtype={'favorite'}
                        size={sharedByMe.groups.length}
                        pendingCount={sharedByMe.pendingCount}
                        onOpen={() => ctx.setOpenSharedByMe('favorite')}
                    />
                )}
                {ctx.gpxLoading || ctx.processingGroups ? (
                    <Loading />
                ) : !isEmpty(ctx.favorites) && ctx.favorites?.groups?.length > 0 ? (
                    <Box
                        ref={listContainerRef}
                        className={gStyles.scrollMainBlock}
                        minWidth={ctx.infoBlockWidth}
                        maxWidth={ctx.infoBlockWidth}
                    >
                        <VirtualizedList
                            items={groupRows}
                            renderItem={(row) => row}
                            getItemKey={(row) => row.key}
                            height={listHeight}
                        />
                    </Box>
                ) : (
                    <Empty title={t('web:empty_favorites')} text={t('web:empty_favorites_description')} />
                )}
            </Box>
        </>
    );
}
