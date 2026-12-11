import actionOpenMap from '../../actions/map/actionOpenMap.mjs';
import actionLogIn from '../../actions/login/actionLogIn.mjs';
import actionFinish from '../../actions/actionFinish.mjs';
import actionOpenFavorites from '../../actions/favorites/actionOpenFavorites.mjs';
import actionDeleteFavGroupsByPattern from '../../actions/favorites/actionDeleteFavGroupsByPattern.mjs';
import actionOpenAddFavorite from '../../actions/favorites/actionOpenAddFavorite.mjs';
import actionCreateFavFolder from '../../actions/favorites/actionCreateFavFolder.mjs';
import {
    assert,
    clickBy,
    enclose,
    expectInputExactBy,
    expectSelectedPinAtFavorite,
    formatLatLon,
    getSavedFavorites,
    getTextBy,
    navigateHash,
    replaceTextBy,
    setMapCenter,
    waitBy,
    waitByRemoved,
} from '../../lib.mjs';
import { By } from 'selenium-webdriver';
import { driver } from '../../options.mjs';
import { cleanupCloud } from '../../util.mjs';

const GROUP_NAME = 'change-location-folder';
const FAVORITE_NAME = 'change-location-point';
const FAVORITE_PLACE = '#17/50.4501/30.5234';
// the Black Sea, as in 111: no address is found there
const NO_ADDRESS_PLACE = { lat: 43.0, lon: 34.0 };
const OLD_ADDRESS = 'Old address';
// the form shows the 7-digit place with 6 digits, the panel the place under the pin
const COORDS_TOLERANCE = 2e-6;

const NAME_INPUT = By.id('se-fav-name-input');
const ADDRESS_INPUT = By.id('se-edit-fav-dialog-address');
const EDIT_DIALOG = By.id('se-edit-fav-dialog');
const EDIT_BACK = By.id('se-back-edit-wpt-panel');
const CHANGE_LOCATION_ROW = By.id('se-edit-fav-change-location');
const CHANGE_LOCATION_PANEL = By.id('se-change-location-panel');
const CHANGE_LOCATION_BACK = By.id('se-back-change-location-panel');
const CHANGE_LOCATION_COORDS = By.id('se-change-location-coords');
const CHANGE_LOCATION_ADDRESS = By.id('se-change-location-address');

export default async function test() {
    await actionOpenMap();
    await actionLogIn();

    try {
        await actionOpenFavorites();
        await actionDeleteFavGroupsByPattern(GROUP_NAME);
        await addFavorite();
        const saved = await getSavedPoint();

        // Apply puts the place and its address into the form, nothing is saved before Save
        await openEdit();
        const picked = await pickNoAddressPlace(saved);
        await enclose(async () => isNear(await readCoords(CHANGE_LOCATION_ROW), picked), {
            tag: 'the picked place in the form',
        });
        await expectInputExactBy(ADDRESS_INPUT, '');
        await expectSavedAt(saved);

        // leaving Edit asks, after Exit the favorite and its pin stay where they were
        await clickBy(EDIT_BACK);
        await clickBy(By.id('se-exit-dialog-exit'));
        await waitByRemoved(EDIT_DIALOG);
        await waitBy(By.id(`se-fav-item-info-${FAVORITE_NAME}`));
        await expectSavedAt(saved);
        await setMapCenter(saved.lat, saved.lon);
        await expectSelectedPinAtFavorite(FAVORITE_NAME);

        // Save writes the picked place with the address of the new place, not the old one
        await openEdit();
        await replaceTextBy(ADDRESS_INPUT, OLD_ADDRESS);
        const moved = await pickNoAddressPlace(saved);
        await clickBy(By.id('se-edit-fav-item-submit'));
        await waitByRemoved(EDIT_DIALOG);
        await waitBy(By.id(`se-fav-item-info-${FAVORITE_NAME}`));
        const point = await expectSavedAt(moved);
        await assert(point.address === null, `the old address is not kept, got ${point.address}`);
        await expectSelectedPinAtFavorite(FAVORITE_NAME);

        // the moved selected pin is still the favorite's own pin
        await openEdit();
        await openChangeLocation();
        await enclose(isSelectedPinHidden, { tag: 'the selected pin hides under the centre pin' });
        await clickBy(CHANGE_LOCATION_BACK);
        await waitBy(EDIT_DIALOG);
        await clickBy(EDIT_BACK);
        await waitByRemoved(EDIT_DIALOG);

        await actionFinish();
    } finally {
        await cleanupCloud({ favorites: [GROUP_NAME] });
    }
}

async function addFavorite() {
    await navigateHash(FAVORITE_PLACE);
    await actionOpenAddFavorite();
    await replaceTextBy(NAME_INPUT, FAVORITE_NAME);
    await actionCreateFavFolder(GROUP_NAME);
    await clickBy(By.id('se-add-fav-btn'));
    await waitByRemoved(By.id('se-add-fav-dialog'));
    await waitBy(By.id(`se-fav-item-info-${FAVORITE_NAME}`));
}

async function openEdit() {
    await clickBy(By.id('se-edit-fav-item'));
    await waitBy(EDIT_DIALOG);
}

async function openChangeLocation() {
    await clickBy(CHANGE_LOCATION_ROW);
    await waitBy(CHANGE_LOCATION_PANEL);
}

// opening the mode keeps the place of the form under the pin; the map moves to the sea, Apply returns to the form
async function pickNoAddressPlace(start) {
    await openChangeLocation();
    await enclose(async () => (await getTextBy(CHANGE_LOCATION_COORDS)).includes(formatLatLon(start, 6)), {
        tag: 'the place of the form under the pin',
    });
    await setMapCenter(NO_ADDRESS_PLACE.lat, NO_ADDRESS_PLACE.lon);
    await enclose(async () => (await getTextBy(CHANGE_LOCATION_ADDRESS)).endsWith('—'), {
        tag: 'no address at the new place',
    });
    const picked = await readCoords(CHANGE_LOCATION_COORDS);
    await clickBy(By.id('se-change-location-apply'));
    await waitByRemoved(CHANGE_LOCATION_PANEL);
    await waitBy(EDIT_DIALOG);

    return picked;
}

async function readCoords(by) {
    const [lat, lon] = (await getTextBy(by)).match(/-?\d+\.\d+/g).map(Number);

    return { lat, lon };
}

function isNear(a, b) {
    return Math.abs(a.lat - b.lat) <= COORDS_TOLERANCE && Math.abs(a.lon - b.lon) <= COORDS_TOLERANCE;
}

async function getSavedPoint() {
    const saved = await getSavedFavorites(GROUP_NAME);
    const point = saved.points?.find((p) => p.name === FAVORITE_NAME);
    await assert(point, `${FAVORITE_NAME} is saved in ${GROUP_NAME}, got ${saved.error ?? 'no point'}`);

    return point;
}

async function expectSavedAt(place) {
    const point = await getSavedPoint();
    await assert(
        isNear(point, place),
        `${FAVORITE_NAME} is saved at ${formatLatLon(place, 7)}, got ${formatLatLon(point, 7)}`
    );

    return point;
}

async function isSelectedPinHidden() {
    return await driver.executeScript(`
        const pin = Object.values(window.__leafletMap._layers).find((l) => l.options?.isSelection);
        return pin?.getElement()?.style.visibility === 'hidden';
    `);
}
