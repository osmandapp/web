import actionOpenMap from '../../actions/map/actionOpenMap.mjs';
import { clickBy, matchTextBy, waitBy, waitByRemoved } from '../../lib.mjs';
import { By } from 'selenium-webdriver';
import { driver } from '../../options.mjs';
import actionFinish from '../../actions/actionFinish.mjs';

const TEMPERATURE = /^-?(50(\.0{1,2})?|[1-4]?[0-9](\.\d{1,2})?|0(\.\d{1,2})?)$/; // -50..50 with optional decimal values
const PRECIPITATION = /^(0(\.\d{1,2})?|[1-9][0-9]?(\.\d{1,2})?|1[0-9]{2}(\.\d{1,2})?|200(\.0{1,2})?)$/; // 0..200 mm with optional decimal values
const WIND = /^([0-2]?[0-9]|30)$/; // 0..30 m/s
const PRESSURE = /^(6[5-9]|7[0-9]|8[01])[0-9]$/; // 650..819 mmHg
const CLOUD = /^([0-9]|[1-9][0-9]|100)(\.\d{1,2})$/; // 0..100% with optional decimal values

export default async function test() {
    await actionOpenMap();

    await clickBy(By.id('se-show-menu-weather'));
    await waitByRemoved(By.id('se-loading-weather-data'));

    await waitBy(By.id('se-weather-forecast-data-Temperature'));
    await matchTextBy(By.id('se-weather-forecast-data-Temperature'), TEMPERATURE);
    await waitBy(By.id('se-weather-forecast-data-Precipitation'));
    await matchTextBy(By.id('se-weather-forecast-data-Precipitation'), PRECIPITATION);
    await waitBy(By.id('se-weather-forecast-data-Wind'));
    await matchTextBy(By.id('se-weather-forecast-data-Wind'), WIND);
    await waitBy(By.id('se-weather-forecast-data-Air pressure'));
    await matchTextBy(By.id('se-weather-forecast-data-Air pressure'), PRESSURE);
    await waitBy(By.id('se-weather-forecast-data-Cloud'));
    await matchTextBy(By.id('se-weather-forecast-data-Cloud'), CLOUD);

    await clickBy(By.id('se-forecast_source'));
    await waitBy(By.id('se-weather-source-actions'));
    await clickBy(By.id('se-ECMWF'));

    await waitByRemoved(By.id('se-loading-weather-data'));
    await waitBy(By.id('se-weather-forecast-data-Wind-not-available'));
    await waitBy(By.id('se-weather-forecast-data-Cloud-not-available'));
    await waitBy(By.id('se-weather-forecast-data-Temperature'));
    await matchTextBy(By.id('se-weather-forecast-data-Temperature'), TEMPERATURE);
    await waitBy(By.id('se-weather-forecast-data-Precipitation'));
    await matchTextBy(By.id('se-weather-forecast-data-Precipitation'), PRECIPITATION);
    await waitBy(By.id('se-weather-forecast-data-Air pressure'));
    await matchTextBy(By.id('se-weather-forecast-data-Air pressure'), PRESSURE);

    await driver.executeScript(
        `localStorage.setItem('unitsSettings', JSON.stringify({ len: 'si_km_m', speed: 'si_kmh' }))`
    );
    await actionOpenMap();

    await clickBy(By.id('se-show-menu-settings'));
    await matchTextBy(By.id('se-unit-temp'), '°C');
    await selectUnit('temp', 'fahrenheit', '°F');
    await selectUnit('press', 'inhg', 'inHg');
    await selectUnit('wind', 'mph', 'mph');
    await selectUnit('precip', 'in', 'in');

    await clickBy(By.id('se-show-menu-weather'));
    await waitByRemoved(By.id('se-loading-weather-data'));
    await matchTextBy(By.id('se-weather-forecast-Temperature'), '°F');
    await matchTextBy(By.id('se-weather-forecast-Air pressure'), 'inHg');
    await matchTextBy(By.id('se-weather-forecast-Wind'), 'mph');
    await matchTextBy(By.id('se-weather-forecast-Precipitation'), 'in/h');

    await clickBy(By.id('se-weather-forecast-Temperature'));
    await waitBy(By.id('se-weather-forecast-details'));
    await matchTextBy(By.id('se-weather-forecast-week-details'), '°F');
    await clickBy(By.id('se-weather-forecast-type-precip'));
    await matchTextBy(By.id('se-weather-forecast-week-details'), /\d\.\d{3}\s+in/);

    await actionFinish();
}

async function selectUnit(type, unit, label) {
    await clickBy(By.id(`se-unit-${type}`));
    await clickBy(By.id(`se-unit-${type}-${unit}`));
    await waitByRemoved(By.id(`se-unit-${type}-${unit}`));
    await matchTextBy(By.id(`se-unit-${type}`), label);
}
