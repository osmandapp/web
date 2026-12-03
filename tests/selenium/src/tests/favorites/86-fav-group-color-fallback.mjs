import actionOpenMap from '../../actions/map/actionOpenMap.mjs';
import actionLogIn from '../../actions/login/actionLogIn.mjs';
import { clickBy, sendKeysBy, waitBy, waitByRemoved } from '../../lib.mjs';
import { By } from 'selenium-webdriver';
import { deleteTrack, getFiles, cleanupCloud } from '../../util.mjs';
import actionFinish from '../../actions/actionFinish.mjs';
import actionOpenFavorites from '../../actions/favorites/actionOpenFavorites.mjs';
import actionDeleteFavGroup from '../../actions/favorites/actionDeleteFavGroup.mjs';
import actionsUploadFavorites from '../../actions/favorites/actionsUploadFavorites.mjs';
import actionUploadGpx from '../../actions/actionUploadGpx.mjs';
import actionLocalToCloud from '../../actions/tracks/actionLocalToCloud.mjs';
import actionOpenLocalTrack from '../../actions/tracks/actionOpenLocalTrack.mjs';
import actionOpenContextMenu from '../../actions/map/actionOpenContextMenu.mjs';
import actionChooseFavFolder from '../../actions/favorites/actionChooseFavFolder.mjs';
import actionSelectDefaultFavColor, {
    DEFAULT_FAV_COLOR_PART,
} from '../../actions/favorites/actionSelectDefaultFavColor.mjs';
import actionSelectLastUsedFavIcon from '../../actions/favorites/actionSelectLastUsedFavIcon.mjs';

const GROUP_NAME = 'ozoo';
const GROUP_COLOR = '00FF00';
const GROUP_ICON = 'amenity_fire_station';
const GROUP_BG = 'square';

const SHOPS_NAME = 'shops';
const SHOPS_COLOR = 'B300FF';
const SHOPS_ICON = 'shop_department_store';
const SHOPS_BG = 'circle';

const HAND_ICON = 'special_star';
const HAND_SHAPE = 'octagon';
const SAVED_FAV_NAME = 'New point';

const POINTS = [
    { name: 'Ведмежий притулок Домажир', bg: 'square', icon: 'special_star' },
    { name: 'Водоспад Шипіт', bg: 'circle', icon: 'suburb' },
    { name: 'Скеля Довбуша', bg: GROUP_BG, icon: 'special_star' }, // no bg → from group
    { name: 'Озеро Синевир', bg: 'octagon', icon: GROUP_ICON }, // no icon → from group
];

export default async function test() {
    await actionOpenMap();
    await actionLogIn();

    const favorites = getFiles({ folder: 'favorites' });
    const trackName = 'test-track-wpt';

    try {
        await actionOpenFavorites();

        // upload ozoo group
        const { path } = favorites.find((t) => t.name === `favorites-${GROUP_NAME}`);
        await clickBy(By.id('se-import-fav-group'));
        await actionsUploadFavorites({ files: path });
        await waitBy(By.id(`se-menu-fav-${GROUP_NAME}`));

        await waitBy(By.id(`se-fav-group-icon-${GROUP_NAME}-rgb(0 255 0)`)); // hexToRgba('#00FF00') → rgb(0 255 0)

        // upload shops group
        const { path: shopsPath } = favorites.find((t) => t.name === `favorites-${SHOPS_NAME}`);
        await clickBy(By.id('se-import-fav-group'));
        await actionsUploadFavorites({ files: shopsPath });
        await waitBy(By.id(`se-menu-fav-${SHOPS_NAME}`));

        // open group folder
        await clickBy(By.id(`se-menu-fav-${GROUP_NAME}`));
        await waitByRemoved(By.id(`se-menu-fav-${GROUP_NAME}`));
        await waitBy(By.id(`se-opened-fav-group-${GROUP_NAME}`));

        // check each point: open → edit → verify preview marker id (bg--icon--color)
        for (const point of POINTS) {
            const expectedPreviewId = favPreviewMarkerId(point.bg, point.icon, GROUP_COLOR);

            await clickBy(By.id(`se-fav-item-name-${point.name}`));
            await waitBy(By.id(`se-fav-item-info-${point.name}`));

            await clickBy(By.id('se-edit-fav-item'));
            await waitBy(By.id('se-edit-fav-dialog'));

            // preview marker must show group color + resolved bg + resolved icon
            await waitBy(By.id(expectedPreviewId));

            await clickBy(By.id('se-back-edit-wpt-panel'));
            await waitByRemoved(By.id('se-edit-fav-dialog'));

            await clickBy(By.id('se-back-wpt-details'));
            await waitByRemoved(By.id(`se-fav-item-info-${point.name}`));
        }

        await clickBy(By.id('se-back-folder-button-favorites'));
        await waitBy(By.id(`se-menu-fav-${GROUP_NAME}`));

        // a new favorite takes the appearance of the chosen folder
        await openAddFavorite();
        await actionChooseFavFolder(GROUP_NAME);
        await waitBy(favPreviewMarkerAnyCase(GROUP_BG, GROUP_ICON, GROUP_COLOR));
        await actionChooseFavFolder(SHOPS_NAME);
        await waitBy(favPreviewMarkerAnyCase(SHOPS_BG, SHOPS_ICON, SHOPS_COLOR));
        await closeAddPanel();

        // color, shape and icon picked by hand stay on a folder change
        await openAddFavorite();
        await actionSelectDefaultFavColor();
        await clickBy(By.id('se-favorite-shape-1'));
        await actionChooseFavFolder(GROUP_NAME);
        await waitBy(favPreviewMarkerAnyCase(HAND_SHAPE, GROUP_ICON, DEFAULT_FAV_COLOR_PART));
        await actionSelectLastUsedFavIcon(HAND_ICON);
        await actionChooseFavFolder(SHOPS_NAME);
        await waitBy(favPreviewMarkerAnyCase(HAND_SHAPE, HAND_ICON, DEFAULT_FAV_COLOR_PART));
        await closeAddPanel();

        // a saved favorite opened again has the appearance of its folder
        await openAddFavorite();
        await sendKeysBy(By.id('se-fav-name-input'), SAVED_FAV_NAME);
        await actionChooseFavFolder(GROUP_NAME);
        await clickBy(By.id('se-add-fav-btn'));
        await waitByRemoved(By.id('se-add-fav-dialog'));
        await waitBy(By.id(`se-fav-item-info-${SAVED_FAV_NAME}`));
        await clickBy(By.id('se-close-wpt-details'));
        await waitByRemoved(By.id(`se-fav-item-info-${SAVED_FAV_NAME}`));
        if (!(await waitBy(By.id(`se-opened-fav-group-${GROUP_NAME}`), { optional: true, idle: true }))) {
            await clickBy(By.id(`se-menu-fav-${GROUP_NAME}`));
            await waitBy(By.id(`se-opened-fav-group-${GROUP_NAME}`));
        }
        await clickBy(By.id(`se-fav-item-name-${SAVED_FAV_NAME}`));
        await waitBy(By.id(`se-fav-item-info-${SAVED_FAV_NAME}`));
        await clickBy(By.id('se-edit-fav-item'));
        await waitBy(By.id('se-edit-fav-dialog'));
        await waitBy(favPreviewMarkerAnyCase(GROUP_BG, GROUP_ICON, GROUP_COLOR));
        await clickBy(By.id('se-back-edit-wpt-panel'));
        await waitByRemoved(By.id('se-edit-fav-dialog'));
        await clickBy(By.id('se-back-wpt-details'));
        await waitByRemoved(By.id(`se-fav-item-info-${SAVED_FAV_NAME}`));
        await clickBy(By.id('se-back-folder-button-favorites'));
        await waitBy(By.id(`se-menu-fav-${GROUP_NAME}`));

        // cleanup
        await actionDeleteFavGroup(GROUP_NAME);
        await actionDeleteFavGroup(SHOPS_NAME);
        await waitBy(By.id('se-empty-page'));

        // --- Track WPT group color fallback ---
        // groupA: #ff0000 (red), groupB: #00ff00 (green) — all points have no own color
        const TRACK_GROUPS = [
            { group: 'groupA', point: 'VELO-6', hex: 'FF0000' },
            { group: 'groupB', point: 'VELO-3', hex: '00FF00', icon: 'special_marker', bg: 'square' },
        ];

        await clickBy(By.id('se-show-menu-tracks'));

        await actionUploadGpx({ mask: trackName + '.gpx' });
        await clickBy(By.id('se-show-menu-planroute'));
        await actionLocalToCloud({ mask: trackName });

        // open track from cloud
        await clickBy(By.id(`se-cloud-track-${trackName}`));
        await waitBy(By.id('se-track-context-menu'));

        // go to waypoints tab
        await clickBy(By.css("[testid='se-tab-points']"));
        await waitBy(By.id('se-waypoints-tab-content'));

        // check one point from each group: click → selected marker id encodes resolved group color
        for (const { group, point, hex } of TRACK_GROUPS) {
            // expand group (groups are collapsed by default when multiple exist)
            await clickBy(By.id(`se-wpt-group-header-${group}`));
            await waitBy(By.id(`se-wpt-row-${point}`));

            await clickBy(By.id(`se-wpt-row-${point}`));
            await waitBy(By.id('se-wpt-details'));

            await waitBy(By.id(`se-selected-marker-${point}-${hex}`));

            await clickBy(By.id('se-back-wpt-details'));
            await waitByRemoved(By.id('se-wpt-details'));
        }

        // cleanup track
        await clickBy(By.id('se-button-back'));
        await deleteTrack(trackName);

        // a new track waypoint takes the appearance of the chosen group
        const {
            group: wptGroup,
            hex: wptGroupColor,
            icon: wptGroupIcon,
            bg: wptGroupBg,
        } = TRACK_GROUPS.find(({ group }) => group === 'groupB');
        await actionOpenLocalTrack(trackName);
        await actionOpenContextMenu();
        await clickBy(By.id('se-add-wpt-action'));
        await waitBy(By.id('se-add-fav-dialog'));
        await actionChooseFavFolder(wptGroup);
        await waitBy(favPreviewMarkerAnyCase(wptGroupBg, wptGroupIcon, wptGroupColor));
        await closeAddPanel();

        await actionFinish();
    } finally {
        await cleanupCloud({ tracks: [trackName], favorites: [GROUP_NAME, SHOPS_NAME] });
    }
}

function favPreviewMarkerId(background, icon, color) {
    const c = String(color ?? '').replace(/^#/, '');
    return `se-add-fav-map-preview--${background}--${icon}--${c}`;
}

function favPreviewMarkerAnyCase(background, icon, color) {
    return By.css(`[id="${favPreviewMarkerId(background, icon, color)}" i]`);
}

async function openAddFavorite() {
    await actionOpenContextMenu();
    await clickBy(By.id('se-add-favorite-action'));
    await waitBy(By.id('se-add-fav-dialog'));
}

async function closeAddPanel() {
    await clickBy(By.id('se-close-add-wpt-panel'));
    await waitByRemoved(By.id('se-add-fav-dialog'));
}
