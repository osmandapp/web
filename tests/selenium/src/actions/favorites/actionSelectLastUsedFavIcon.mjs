import { By } from 'selenium-webdriver';
import { clickBy, waitBy, waitByRemoved } from '../../lib.mjs';

/**
 * Action: actionSelectLastUsedFavIcon(icon)
 *
 * Param: icon <String> icon of the last used row of the icon panel
 *
 * test: the icon is picked by hand in the open favorite panel and the icon panel is closed
 */
export default async function test(icon) {
    await clickBy(By.id('se-fav-icon-row'));
    await waitBy(By.id('se-back-icon-selection-panel'));
    await waitBy(By.id(`se-fav-icon-last-used-${icon}`));
    await clickBy(By.id(`se-fav-icon-last-used-${icon}`));
    await clickBy(By.id('se-back-icon-selection-panel'));
    await waitByRemoved(By.id('se-back-icon-selection-panel'));
}
