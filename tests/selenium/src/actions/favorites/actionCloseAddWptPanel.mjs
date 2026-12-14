import { By } from 'selenium-webdriver';
import { clickBy, waitByRemoved } from '../../lib.mjs';

export default async function test() {
    await clickBy(By.id('se-close-add-wpt-panel'));
    await waitByRemoved(By.id('se-add-fav-dialog'));
}
