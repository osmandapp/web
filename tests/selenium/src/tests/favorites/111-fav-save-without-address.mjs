import actionOpenMap from '../../actions/map/actionOpenMap.mjs';
import actionLogIn from '../../actions/login/actionLogIn.mjs';
import {
    assert,
    clickBy,
    expectInputExactBy,
    getSavedFavorites,
    navigateHash,
    replaceTextBy,
    sendKeysBy,
    waitBy,
    waitByRemoved,
} from '../../lib.mjs';
import { By } from 'selenium-webdriver';
import { driver, url } from '../../options.mjs';
import { cleanupCloud } from '../../util.mjs';
import actionFinish from '../../actions/actionFinish.mjs';
import actionOpenAddFavorite from '../../actions/favorites/actionOpenAddFavorite.mjs';
import actionChooseFavFolder from '../../actions/favorites/actionChooseFavFolder.mjs';
import actionCreateFavFolder from '../../actions/favorites/actionCreateFavFolder.mjs';

const GROUP_NAME = 'no-address-folder';
const FAVORITE_NAME = 'no-address-point';
const RENAMED_FAVORITE_NAME = 'no-address-point-2';
const POI_FAVORITE_NAME = 'no-address-poi';
const NO_ADDRESS_PLACE = '#17/43.0/34.0';
const NO_ADDRESS_POI_URL = `poi/?name=${encodeURIComponent('Шипіт')}&type=attraction&pin=${encodeURIComponent('48.6559,23.2639')}#16/48.6559/23.2639`;
const ADDRESS_INPUT = By.id('se-edit-fav-dialog-address');
const ADDRESS_LOADER = By.id('se-wpt-address-loader');

export default async function test() {
    await actionOpenMap();
    await actionLogIn();

    try {
        await navigateHash(NO_ADDRESS_PLACE);
        await actionOpenAddFavorite();
        await sendKeysBy(By.id('se-fav-name-input'), FAVORITE_NAME);
        await actionCreateFavFolder(GROUP_NAME);
        await clickBy(By.id('se-add-fav-btn'));
        await waitByRemoved(By.id('se-add-fav-dialog'));
        await waitBy(By.id(`se-fav-item-info-${FAVORITE_NAME}`));
        await waitByRemoved(ADDRESS_LOADER);

        await clickBy(By.id('se-edit-fav-item'));
        await waitBy(By.id('se-edit-fav-dialog'));
        await expectInputExactBy(ADDRESS_INPUT, '');
        await replaceTextBy(By.id('se-fav-name-input'), RENAMED_FAVORITE_NAME);
        await clickBy(By.id('se-edit-fav-item-submit'));
        await waitByRemoved(By.id('se-edit-fav-dialog'));
        await waitBy(By.id(`se-fav-item-info-${RENAMED_FAVORITE_NAME}`));
        await assertSavedWithoutAddress(RENAMED_FAVORITE_NAME);

        await driver.get(url.split('#')[0] + NO_ADDRESS_POI_URL);
        await waitBy(By.id('se-add-poi-to-fav-item'));
        await waitByRemoved(ADDRESS_LOADER);
        await clickBy(By.id('se-add-poi-to-fav-item'));
        await waitBy(By.id('se-add-fav-dialog'));
        await expectInputExactBy(ADDRESS_INPUT, '');
        await replaceTextBy(By.id('se-fav-name-input'), POI_FAVORITE_NAME);
        await actionChooseFavFolder(GROUP_NAME);
        await clickBy(By.id('se-add-fav-btn'));
        await waitByRemoved(By.id('se-add-fav-dialog'));
        await assertSavedWithoutAddress(POI_FAVORITE_NAME);

        await actionFinish();
    } finally {
        await cleanupCloud({ favorites: [GROUP_NAME] });
    }
}

async function assertSavedWithoutAddress(pointName) {
    const saved = await getSavedFavorites(GROUP_NAME);
    const point = saved.points?.find(({ name }) => name === pointName);
    await assert(
        point?.address === null,
        `${pointName} is saved without an address, got ${saved.error ?? point?.address ?? 'no point'}`
    );
}
