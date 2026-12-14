import { By } from 'selenium-webdriver';
import { clickBy, waitBy } from '../../lib.mjs';
import actionOpenContextMenu from '../map/actionOpenContextMenu.mjs';

export default async function test() {
    await actionOpenContextMenu();
    await clickBy(By.id('se-add-favorite-action'));
    await waitBy(By.id('se-add-fav-dialog'));
}
