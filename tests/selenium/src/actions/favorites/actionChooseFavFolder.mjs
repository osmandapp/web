import { By } from 'selenium-webdriver';
import { clickBy, waitBy, waitByRemoved } from '../../lib.mjs';

/**
 * Action: actionChooseFavFolder(name)
 *
 * Param: name <String> folder of a favorite or group of a track waypoint
 *
 * test: the folder is chosen in the open favorite panel and the folder list is closed
 */
export default async function test(name) {
    await clickBy(By.id('se-fav-group-selector'));
    await waitBy(By.id('se-back-folder-selection-panel'));
    await clickBy(By.id(`se-fav-group-item-${name}`));
    await clickBy(By.id('se-back-folder-selection-panel'));
    await waitByRemoved(By.id('se-back-folder-selection-panel'));
}
