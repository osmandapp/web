import { By } from 'selenium-webdriver';
import { clickBy, enclose, getTrackLines, matchTextBy, sendKeysBy, waitBy, waitByRemoved } from '../../lib.mjs';
import { driver } from '../../options.mjs';
import actionOpenMap from '../../actions/map/actionOpenMap.mjs';
import actionLogIn from '../../actions/login/actionLogIn.mjs';
import actionFinish from '../../actions/actionFinish.mjs';
import actionIdleWait from '../../actions/actionIdleWait.mjs';
import actionAddOneTrack from '../../actions/tracks/actionAddOneTrack.mjs';
import actionOpenAddFavorite from '../../actions/favorites/actionOpenAddFavorite.mjs';
import actionDeleteAllFavorites from '../../actions/favorites/actionDeleteAllFavorites.mjs';
import { cleanupCloud, deleteTrack } from '../../util.mjs';

const TRACK = 'test-routed-osrm';
const FAVORITE = 'AppearanceGuardFav';
const TRACK_CARD = By.id('se-track-context-menu');
const PANEL = By.id('se-track-appearance-apply');
const WIDTH = By.id('se-track-appearance-width-value');
const ARROWS = 'se-track-appearance-arrows';
const START_FINISH = 'se-track-appearance-start-finish';
const KEEP_EDITING = By.id('se-exit-dialog-keep-editing');
const EXIT = By.id('se-exit-dialog-exit');
const SELECTED_FAVORITE_PIN = By.css(`[id^="se-selected-marker-${FAVORITE}-"]`);

export default async function test() {
    await actionOpenMap();
    await actionLogIn();

    try {
        await clickBy(By.id('se-show-menu-tracks'));
        await actionAddOneTrack(TRACK);
        await clickBy(By.id(`se-cloud-track-${TRACK}`));
        await waitBy(TRACK_CARD);
        await enclose(async () => (await getTrackLines(`${TRACK}.gpx`)).length > 0, { tag: 'track drawn' });

        // the favorite to click on the map while the appearance has unsaved changes
        await actionOpenAddFavorite();
        await sendKeysBy(By.id('se-fav-name-input'), FAVORITE);
        await clickBy(By.id('se-add-fav-btn'));
        await waitByRemoved(By.id('se-add-fav-dialog'));
        await clickBy(By.id('se-close-wpt-details'));
        await waitBy(TRACK_CARD);
        const savedWeight = await lineWeight();

        // the map shows a change at once, back asks before the change is lost and Exit drops it from the map
        await openAppearance();
        await makeChange();
        await enclose(async () => (await lineWeight()) > savedWeight, { tag: 'bold preview' });
        await clickBy(By.id('se-back-track-appearance'));
        await keepEditing();
        await clickBy(By.id('se-back-track-appearance'));
        await exitWithoutSaving();
        await waitBy(TRACK_CARD);
        await enclose(async () => (await lineWeight()) === savedWeight, { tag: 'preview removed' });

        // the left menu and a favorite on the map ask before they change anything: Keep editing leaves no pin selected
        await openAppearance();
        await makeChange();
        await clickBy(By.id('se-show-menu-favorites'));
        await keepEditing();
        await clickBy(By.id(`se-fav-map-marker-${FAVORITE}`));
        await keepEditing();
        await waitByRemoved(SELECTED_FAVORITE_PIN);
        await clickBy(By.id('se-back-track-appearance'));
        await exitWithoutSaving();
        await waitBy(TRACK_CARD);

        // Exit on a click on the favorite opens it
        await openAppearance();
        await makeChange();
        await clickBy(By.id(`se-fav-map-marker-${FAVORITE}`));
        await exitWithoutSaving();
        await waitBy(By.id(`se-fav-item-info-${FAVORITE}`));
        await clickBy(By.id('se-close-wpt-details'));
        await waitBy(TRACK_CARD);

        // Apply saves the appearance to the cloud: it is there after a reload
        await openAppearance();
        await makeChange();
        await clickBy(By.id(ARROWS));
        await clickBy(By.id(START_FINISH));
        await clickBy(PANEL);
        await waitByRemoved(PANEL);
        await waitBy(TRACK_CARD);
        await enclose(async () => (await lineWeight()) > savedWeight, { tag: 'bold saved' });
        await driver.navigate().refresh();
        await waitBy(TRACK_CARD);
        await openAppearance();
        await expectAppearance({ width: 'Bold', arrows: true, startFinish: false });

        // Reset to default goes back to the look of the GPX: it has no appearance tags
        await clickBy(By.id('se-track-appearance-reset'));
        await expectAppearance({ width: 'Medium', arrows: false, startFinish: true });
        await clickBy(PANEL);
        await waitByRemoved(PANEL);
        await openAppearance();
        await expectAppearance({ width: 'Medium', arrows: false, startFinish: true });

        // with no changes back closes at once
        await clickBy(By.id('se-back-track-appearance'));
        await waitByRemoved(PANEL);
        await waitBy(TRACK_CARD);

        // Exit lets the left menu switch
        await openAppearance();
        await makeChange();
        await clickBy(By.id('se-show-menu-favorites'));
        await exitWithoutSaving();
        await waitBy(By.id('se-import-fav-group'));

        await actionDeleteAllFavorites([]);
        await clickBy(By.id('se-show-menu-tracks'));
        await deleteTrack(TRACK);
        await actionFinish();
    } finally {
        await cleanupCloud({ tracks: [TRACK], favorites: ['favorites'] });
    }
}

async function lineWeight() {
    const lines = await getTrackLines(`${TRACK}.gpx`);

    return Math.max(...lines.filter((line) => line.size > 2).map((line) => line.weight));
}

async function openAppearance() {
    await clickBy(By.id('se-track-actions-appearance'));
    await waitBy(PANEL);
}

async function makeChange() {
    await clickBy(By.id('se-track-appearance-width-bold'));
    await matchTextBy(WIDTH, 'Bold');
    await actionIdleWait(); // the exit guard registers after the render that follows the change
}

async function keepEditing() {
    await clickBy(KEEP_EDITING);
    await waitByRemoved(KEEP_EDITING);
    await waitBy(PANEL);
    await matchTextBy(WIDTH, 'Bold');
}

async function exitWithoutSaving() {
    await clickBy(EXIT);
    await waitByRemoved(PANEL);
}

async function expectAppearance({ width, arrows, startFinish }) {
    await matchTextBy(WIDTH, width);
    await enclose(
        async () =>
            (await (await waitBy(By.id(ARROWS))).isSelected()) === arrows &&
            (await (await waitBy(By.id(START_FINISH))).isSelected()) === startFinish,
        { tag: `arrows ${arrows}, start/finish ${startFinish}` }
    );
}
