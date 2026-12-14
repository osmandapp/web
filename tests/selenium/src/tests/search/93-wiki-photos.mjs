import actionOpenMap from '../../actions/map/actionOpenMap.mjs';
import actionLogIn from '../../actions/login/actionLogIn.mjs';
import actionFinish from '../../actions/actionFinish.mjs';
import { clickBy, matchInnerTextBy, waitBy, waitByRemoved } from '../../lib.mjs';
import { By } from 'selenium-webdriver';

const MODAL_PHOTO = '[id^="se-photo-modal-"]';

export default async function test() {
    await actionOpenMap();
    await actionLogIn();

    await clickBy(By.id('se-show-menu-search'));

    await waitByRemoved(By.id('se-wiki-place-progress'));
    await waitBy(By.id('se-wiki-places-items'));
    await waitBy(By.id('se-show-all-wiki-place'));
    await clickBy(By.id('se-show-all-wiki-place'));
    await waitBy(By.id('se-wiki-place-171599273'));
    await clickBy(By.id('se-wiki-place-171599273'));

    await waitBy(By.id('se-wpt-details'));
    await waitBy(By.id('se-wpt-photos'));

    // the photo is hidden until it is loaded
    const mainPhoto = By.css('#se-wpt-photos img[id^="se-photo-"][style*="display: block"]');
    const mainPhotoElement = await waitBy(mainPhoto);
    const mediaId = (await mainPhotoElement.getAttribute('id')).replace('se-photo-', '');
    await clickBy(mainPhoto);
    await waitBy(By.css(`.swiper-slide-active #se-photo-modal-${mediaId}`));

    await matchPhotoInfo();

    await clickBy(By.id('se-next-photo'));
    await waitBy(By.css(`.swiper-slide-active ${MODAL_PHOTO}:not(#se-photo-modal-${mediaId})`));

    await matchPhotoInfo();

    await clickBy(By.id('se-close-photo'));
    await waitByRemoved(By.css(MODAL_PHOTO));

    await actionFinish();
}

async function matchPhotoInfo() {
    await matchInnerTextBy(By.id('se-photo-date'), /Date: \S/);
    await matchInnerTextBy(By.id('se-photo-author'), /Author: \S/);
    await matchInnerTextBy(By.id('se-photo-license'), /License: \S/);
    await matchInnerTextBy(By.id('se-photo-description'), /Description: \S/);
}
