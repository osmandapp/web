import actionOpenMap from '../../actions/map/actionOpenMap.mjs';
import actionLogIn from '../../actions/login/actionLogIn.mjs';
import { assert, clickBy, sendKeysBy, waitBy, waitByRemoved } from '../../lib.mjs';
import { By } from 'selenium-webdriver';
import { driver } from '../../options.mjs';
import { cleanupCloud } from '../../util.mjs';
import actionFinish from '../../actions/actionFinish.mjs';
import actionOpenAddFavorite from '../../actions/favorites/actionOpenAddFavorite.mjs';
import actionCloseAddWptPanel from '../../actions/favorites/actionCloseAddWptPanel.mjs';

const GROUP_NAME = 'advanced-folder-icons';
const CONFECTIONERY_ICON = 'shop_confectionery';
const DIALOG = By.id('se-add-new-fav-group-dialog');
const SHOP_TAB = By.css("[testid='se-fav-icon-tab-shop']");
const CONFECTIONERY_TILE = By.css(`[id^="se-favorite-icon-"]:has(img[src$="mx_${CONFECTIONERY_ICON}.svg"])`);

export default async function test() {
    await actionOpenMap();
    await actionLogIn();

    try {
        await actionOpenAddFavorite();

        await clickBy(By.id('se-fav-group-selector'));
        await waitBy(By.id('se-back-folder-selection-panel'));
        await clickBy(By.id('se-add-folder-btn'));
        await waitBy(By.id('se-add-fav-folder-dialog'));
        await clickBy(By.id('se-add-fav-folder-advanced-btn'));
        await waitBy(DIALOG);

        await sendKeysBy(By.id('se-fav-group-name-input'), GROUP_NAME);
        await clickBy(SHOP_TAB);
        await waitBy(CONFECTIONERY_TILE);
        const brokenIcons = await countBrokenIcons();
        await assert(brokenIcons === 0, `every icon of the shop tab loads, broken: ${brokenIcons}`);

        await clickBy(CONFECTIONERY_TILE);
        await clickBy(By.id('se-add-new-fav-group-btn'));
        await waitByRemoved(DIALOG);

        const saved = await getSavedGroupIcon(GROUP_NAME);
        await assert(
            saved.icon === CONFECTIONERY_ICON,
            `the folder icon is ${CONFECTIONERY_ICON}, got ${saved.error ?? saved.icon}`
        );

        await clickBy(By.id('se-back-folder-selection-panel'));
        await waitByRemoved(By.id('se-back-folder-selection-panel'));
        await actionCloseAddWptPanel();

        await actionFinish();
    } finally {
        await cleanupCloud({ favorites: [GROUP_NAME] });
    }
}

async function countBrokenIcons() {
    return await driver.executeAsyncScript(`
        const done = arguments[arguments.length - 1];
        const icons = [...document.querySelectorAll('[id^="se-favorite-icon-"] img')];
        Promise.all(icons.map((icon) => icon.decode().then(() => 0, () => 1))).then((results) =>
            done(results.reduce((sum, broken) => sum + broken, 0))
        );
    `);
}

async function getSavedGroupIcon(name) {
    return await driver.executeAsyncScript(
        `
        const fileName = arguments[0];
        const done = arguments[arguments.length - 1];
        fetch('/mapapi/download-file?type=FAVOURITES&name=' + encodeURIComponent(fileName))
            .then((response) => (response.ok ? response.text() : Promise.reject(new Error('HTTP ' + response.status))))
            .then((text) => {
                const doc = new DOMParser().parseFromString(text, 'text/xml');
                const group = [...doc.getElementsByTagName('*')].find((el) => el.localName === 'group');
                done({ icon: group?.getAttribute('icon') });
            })
            .catch((error) => done({ error: error.message }));
    `,
        `favorites-${name}.gpx`
    );
}
