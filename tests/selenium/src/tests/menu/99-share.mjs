import actionOpenMap from '../../actions/map/actionOpenMap.mjs';
import actionLogIn from '../../actions/login/actionLogIn.mjs';
import { assert, clickBy, getUrl, waitBy, waitByRemoved } from '../../lib.mjs';
import { By } from 'selenium-webdriver';
import actionImportCloudTrack from '../../actions/tracks/actionImportCloudTrack.mjs';
import actionCheckDisabled from '../../actions/actionCheckDisabled.mjs';
import { deleteTrack, getFiles, cleanupCloud } from '../../util.mjs';
import actionIdleWait from '../../actions/actionIdleWait.mjs';
import actionFinish from '../../actions/actionFinish.mjs';
import { TEST_LOGIN2, TEST_PASSWORD2 } from '../../options.mjs';
import actionLogOut from '../../actions/login/actionLogOut.mjs';
import actionSwitchUser from '../../actions/login/actionSwitchUser.mjs';
import actionSetShareType from '../../actions/actionSetShareType.mjs';
import actionOpenShare from '../../actions/actionOpenShare.mjs';
import actionDeleteAllFavorites from '../../actions/favorites/actionDeleteAllFavorites.mjs';
import actionOpenFavorites from '../../actions/favorites/actionOpenFavorites.mjs';
import actionUploadFavGroup from '../../actions/favorites/actionUploadFavGroup.mjs';

export default async function test() {
    const tracks = getFiles({ folder: 'gpx' });
    const trackName = 'test-track-mixed';
    const trackName2 = 'test-wiki-kyiv';

    const favorites = getFiles({ folder: 'favorites' });
    const favNameShort = 'shops';
    const favName2Short = 'food';
    const favWptName = 'Test wpt';

    const userName = 'osmandtest2';

    let linkTrack1;
    let linkTrack2;
    let linkFav1;
    let linkFav2;

    try {
        //start
        await actionOpenMap();
        await actionLogIn();

        await clickBy(By.id('se-show-menu-tracks'));

        await actionImportCloudTrack(tracks, trackName);
        await actionImportCloudTrack(tracks, trackName2);

        // create shared track
        await actionOpenShare(trackName);

        linkTrack1 = await createShareFile(trackName);

        // check owner can open shared track
        await actionOpenMap(linkTrack1);
        await waitBy(By.id('se-share-file'));
        await clickBy(By.id('se-close-share-file'));

        await clickBy(By.id('se-show-menu-tracks'));

        await waitBy(By.id(`se-cloud-track-${trackName}`));
        await clickBy(By.id(`se-cloud-track-${trackName}`));
        await waitBy(By.id('se-track-context-menu'));
        await clickBy(By.id('se-button-back'));
        await waitBy(By.id(`se-cloud-track-${trackName}`));

        await actionOpenShare(trackName2);
        linkTrack2 = await createShareFile(trackName2);

        // prepared favorites

        await actionOpenFavorites();
        await actionUploadFavGroup(favorites);

        await actionOpenShare(favNameShort, 'favorite-folder');
        linkFav1 = await createShareFile(favNameShort);

        // check owner can open the Share menu of favorites by its url
        const favShareMenuUrl = (await getUrl()).split('/map/')[1].split('#')[0];
        await actionOpenMap(favShareMenuUrl);
        await waitBy(By.id(`se-share-file-item-${favNameShort}`));

        await clickBy(By.id('se-close-share-menu'));

        await actionOpenShare(favName2Short, 'favorite-folder');
        linkFav2 = await createShareFile(favName2Short);

        // send request to access from another user
        await actionSwitchUser({ login: TEST_LOGIN2, password: TEST_PASSWORD2 });

        await requestAccess(linkTrack1);
        await requestAccess(linkTrack2);
        await requestAccess(linkFav1);
        await requestAccess(linkFav2);

        // check pending user can not open the track
        await actionOpenMap(linkTrack1);
        await waitBy(By.id('se-pending-access-error'));
        await clickBy(By.id('se-close-share-file'));

        // check pending tracks are not in shared with me
        await clickBy(By.id('se-show-menu-tracks'));
        await waitBy(By.id('se-track-menu'), { idle: true });
        // the folder is hidden when nothing is shared
        await clickBy(By.id('se-shared-folder-track'), { optional: true, now: true });
        await waitByRemoved(By.id('se-cloud-track-' + trackName));
        await waitByRemoved(By.id('se-cloud-track-' + trackName2));

        // approve access
        await actionSwitchUser();

        await clickBy(By.id('se-show-menu-tracks'));
        await approveAccessTrack(trackName, userName);
        await blockAccessTrack(trackName2, userName);

        // check blocked user can not open the track
        await actionSwitchUser({ login: TEST_LOGIN2, password: TEST_PASSWORD2 });
        await actionOpenMap(linkTrack2);
        await waitBy(By.id('se-blocked-access-error'));
        await waitByRemoved(By.id('se-request-access-error'));
        await clickBy(By.id('se-close-share-file'));

        // check blocked track is not in shared with me
        await clickBy(By.id('se-show-menu-tracks'));
        await waitBy(By.id('se-shared-folder-track'));
        await clickBy(By.id('se-shared-folder-track'));
        await waitBy(By.id('se-tracks-folder'));
        await waitBy(By.id('se-cloud-track-' + trackName));
        await waitByRemoved(By.id('se-cloud-track-' + trackName2));

        // approve blocked user
        await actionSwitchUser();
        await clickBy(By.id('se-show-menu-tracks'));
        await approveAccessTrack(trackName2, userName, 'se-blocked-tab');

        await clickBy(By.id('se-show-menu-favorites'));
        await approveAccessFav(favNameShort, userName);
        await approveAccessFav(favName2Short, userName);

        // check shared with me
        await actionSwitchUser({ login: TEST_LOGIN2, password: TEST_PASSWORD2 });
        // check shared link
        await actionOpenMap(linkTrack1);
        await waitBy(By.id('se-share-file'));
        await clickBy(By.id('se-close-share-file'));

        // check shared track
        await clickBy(By.id('se-show-menu-tracks'));
        await waitBy(By.id('se-shared-folder-track'));
        await clickBy(By.id('se-shared-folder-track'));
        await waitBy(By.id('se-tracks-folder'));
        await waitBy(By.id('se-cloud-track-' + trackName));
        await waitBy(By.id('se-cloud-track-' + trackName2));

        // check shared favorites
        await clickBy(By.id('se-show-menu-favorites'));
        await waitBy(By.id('se-shared-folder-favorite'));
        await clickBy(By.id('se-shared-folder-favorite'));
        await waitBy(By.id(`se-menu-fav-${favNameShort}`));
        await waitBy(By.id(`se-menu-fav-${favName2Short}`));

        await actionSwitchUser();

        // make favorites share public
        await clickBy(By.id('se-show-menu-favorites'));
        await actionOpenShare(favNameShort, 'favorite-folder');
        linkFav1 = await setPublicShareType(favNameShort);
        await clickBy(By.id('se-close-share-menu'));

        // check anonymous user can open public favorites and favorite details
        await actionLogOut();
        await checkAnonymousPublicFavorites(linkFav1, favWptName);

        await actionLogIn();
        await clickBy(By.id('se-show-menu-tracks'));

        await deleteTrack(trackName);
        await deleteTrack(trackName2);

        await clickBy(By.id('se-show-menu-favorites'));
        await actionDeleteAllFavorites(favorites);

        await actionFinish();
    } finally {
        await cleanupCloud({
            tracks: [trackName, trackName2],
            favorites: favorites.map(({ name }) => name),
            mainUser: true,
        });
    }
}

async function requestAccess(link) {
    await actionOpenMap(link);
    await waitBy(By.id('se-request-access-error'));
    await clickBy(By.id('se-request-access-btn'));
    await waitBy(By.id('se-pending-access-error'));
}

async function createShareFile(name) {
    await waitBy(By.id('se-selected-share-type-Private'));
    await waitBy(By.id('se-private-access-list'));
    await waitByRemoved(By.id('se-public-access-list'));
    await waitByRemoved(By.id('se-user-access-list'));
    await actionCheckDisabled('se-share-generate-link');

    const link = await actionSetShareType(name, 'Request Only');
    await waitByRemoved(By.id('se-private-access-list'));
    await waitByRemoved(By.id('se-public-access-list'));
    await waitBy(By.id('se-user-access-list'));

    return link;
}

async function setPublicShareType(name) {
    await waitBy(By.id('se-selected-share-type-Request Only'));
    const link = await actionSetShareType(name, 'Anyone');
    await waitByRemoved(By.id('se-user-access-list'));
    await waitBy(By.id('se-public-access-list'));

    return link;
}

async function checkAnonymousPublicFavorites(link, wptName) {
    await actionOpenMap(link);
    await waitBy(By.id('se-share-file'));
    await waitBy(By.id(`se-fav-item-name-${wptName}`));

    await actionIdleWait();
    await waitBy(By.id('se-login-button'));
    await assert((await getUrl()).includes(link), 'anonymous user was redirected from share link');

    await clickBy(By.id(`se-fav-item-name-${wptName}`));
    await waitBy(By.id('se-back-wpt-details'));
    await waitByRemoved(By.id('se-share-file'), true);

    await clickBy(By.id('se-back-wpt-details'));
    await waitByRemoved(By.id('se-back-wpt-details'));
    await waitBy(By.id('se-share-file'));
    await waitBy(By.id(`se-fav-item-name-${wptName}`));
}

async function blockAccessTrack(name, userName) {
    await actionOpenShare(name);
    await clickBy(By.id('se-pending-tab'));
    await waitBy(By.id(`se-user-access-item-${userName}`));
    await clickBy(By.id('se-block-access'));
    await waitByRemoved(By.id(`se-user-access-item-${userName}`));
    await clickBy(By.id('se-blocked-tab'));
    await waitBy(By.id(`se-user-access-item-${userName}`));
    await clickBy(By.id('se-close-share-menu'));
}

async function approveAccessTrack(name, userName, tab = 'se-pending-tab') {
    await actionOpenShare(name);
    await clickBy(By.id(tab));
    await waitBy(By.id(`se-user-access-item-${userName}`));
    await clickBy(By.id('se-approve-access'));
    await waitByRemoved(By.id(`se-user-access-item-${userName}`));
    await clickBy(By.id('se-approved-tab'));
    await waitBy(By.id(`se-user-access-item-${userName}`));
    await clickBy(By.id('se-close-share-menu'));
}

async function approveAccessFav(name, userName) {
    await actionOpenShare(name, 'favorite-folder');
    await clickBy(By.id('se-pending-tab'));
    await waitBy(By.id(`se-user-access-item-${userName}`));
    await clickBy(By.id('se-approve-access'));
    await waitByRemoved(By.id(`se-user-access-item-${userName}`));
    await clickBy(By.id('se-approved-tab'));
    await waitBy(By.id(`se-user-access-item-${userName}`));
    await clickBy(By.id('se-close-share-menu'));
}
