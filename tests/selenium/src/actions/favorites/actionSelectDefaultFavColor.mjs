import { By } from 'selenium-webdriver';
import { clickBy, waitBy, waitByRemoved } from '../../lib.mjs';

export const DEFAULT_FAV_COLOR_PART = 'eecc22';

/**
 * Action: actionSelectDefaultFavColor()
 *
 * test: the default color is picked by hand in the open favorite panel while the point still has it
 */
export default async function test() {
    await clickBy(By.id('se-fav-color-row'));
    await waitBy(By.id('se-back-color-selection-panel'));
    const swatch = await waitBy(By.id(`se-color-item-${DEFAULT_FAV_COLOR_PART}`), { optional: true, idle: true });
    if (swatch) {
        await swatch.click();
    } else {
        await clickBy(By.id('se-color-add-btn'));
        await waitBy(By.id('se-color-picker-dialog'));
        await clickBy(By.id('se-color-picker-apply'));
        await waitByRemoved(By.id('se-color-picker-dialog'));
    }
    await clickBy(By.id('se-back-color-selection-panel'));
    await waitByRemoved(By.id('se-back-color-selection-panel'));
}
