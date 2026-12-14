import { By } from 'selenium-webdriver';
import { clickBy, sendKeysBy, waitBy, waitByRemoved } from '../../lib.mjs';

export default async function test(name) {
    await clickBy(By.id('se-fav-group-selector'));
    await waitBy(By.id('se-back-folder-selection-panel'));
    await clickBy(By.id('se-add-folder-btn'));
    await waitBy(By.id('se-add-fav-folder-dialog'));
    await sendKeysBy(By.id('se-add-fav-folder-name-input'), name);
    await clickBy(By.id('se-add-fav-folder-save-btn'));
    await waitByRemoved(By.id('se-add-fav-folder-dialog'));
    await clickBy(By.id('se-back-folder-selection-panel'));
    await waitByRemoved(By.id('se-back-folder-selection-panel'));
}
