import React from 'react';
import { ReactComponent as TemperatureIcon } from '../assets/icons/ic_action_thermometer.svg';
import { ReactComponent as PressureIcon } from '../assets/icons/ic_action_air_pressure.svg';
import { ReactComponent as WindIcon } from '../assets/icons/ic_action_wind.svg';
import { ReactComponent as CloudIcon } from '../assets/icons/ic_action_clouds.svg';
import { ReactComponent as PrecipitationIcon } from '../assets/icons/ic_action_precipitation.svg';
import styles from '../menu/weather/weather.module.css';
import i18n from '../i18n';
import { WEATHER_COORDS_DECIMALS } from './GlobalManager';
import { apiGet } from '../util/HttpApi';
import {
    celsiusToFahrenheit,
    convertPressureHPa,
    convertSpeedMS,
    lengthUnitsMap,
    mmToInches,
    pressureUnitsMap,
    TEMP_CELSIUS,
    TEMP_FAHRENHEIT,
    temperatureUnitsMap,
    windUnitsMap,
} from '../menu/settings/units/UnitsConverter';

export const GFS_WEATHER_TYPE = 'gfs'; // step 1 hour, after 24 hours after the current time - 3 hours
export const ECMWF_WEATHER_TYPE = 'ecmwf'; // step 3 hour, after 5 days after the current day - 6 hours

export const LOCAL_STORAGE_WEATHER_LOC = 'weatherLoc';
export const LOCAL_STORAGE_WEATHER_FORECAST_DAY = 'weatherForecastDay';
export const LOCAL_STORAGE_WEATHER_FORECAST_WEEK = 'weatherForecastWeek';
export const LOCAL_STORAGE_WEATHER_TYPE = 'weatherType';

export function getSavedWeekForecast() {
    const raw = localStorage.getItem(LOCAL_STORAGE_WEATHER_FORECAST_WEEK);
    if (!raw) return null;
    try {
        const weatherData = JSON.parse(raw);
        if (
            Array.isArray(weatherData) &&
            weatherData.length > 0 &&
            weatherData.every((item) => typeof item === 'object' && item !== null && 'ts' in item)
        ) {
            return weatherData;
        }
    } catch {
        return null;
    }
    return null;
}

function getLayers() {
    let allLayers = {};
    allLayers[GFS_WEATHER_TYPE] = getWeatherLayers(GFS_WEATHER_TYPE);
    allLayers[ECMWF_WEATHER_TYPE] = getWeatherLayers(ECMWF_WEATHER_TYPE);
    return allLayers;
}

export const TEMP_LAYER_KEY = 'temp';
export const PRECIP_LAYER_KEY = 'precip';
export const WIND_LAYER_KEY = 'wind';
export const PRESS_LAYER_KEY = 'press';
export const CLOUD_LAYER_KEY = 'cloud';

export function getWeatherLayers(type) {
    const layers = [
        {
            id: 'temperature',
            key: TEMP_LAYER_KEY,
            name: () => i18n?.t('map_settings_weather_temp'),
            opacity: 0.5,
            icon: <TemperatureIcon className={styles.icon} />,
            units: temperatureUnitsMap[TEMP_CELSIUS].symbol,
            fixed: 1,
            checkValue: (value) => value,
        },
        {
            id: 'precip',
            key: PRECIP_LAYER_KEY,
            name: () => i18n?.t('map_settings_weather_precip'),
            opacity: 0.7,
            icon: <PrecipitationIcon className={styles.icon} />,
            units: i18n?.t('weather_precip_mm'),
            hourlyUnits: () => i18n?.t('web:weather_precip_mmh'),
            fixed: 2,
            checkValue: (value) => value,
        },
        {
            id: 'wind',
            key: WIND_LAYER_KEY,
            name: () => i18n?.t('map_settings_weather_wind'),
            opacity: 0.6,
            icon: <WindIcon className={styles.icon} />,
            units: i18n?.t('weather_wind_ms'),
            fixed: 2,
            onlyGFS: true,
            checkValue: (value) => value,
        },
        {
            id: 'pressure',
            key: PRESS_LAYER_KEY,
            name: () => i18n?.t('map_settings_weather_air_pressure'),
            opacity: 0.6,
            icon: <PressureIcon className={styles.icon} />,
            units: i18n?.t('weather_pressure_hpa'),
            fixed: 0,
            checkValue: (value) => value,
        },
        {
            id: 'cloud',
            key: CLOUD_LAYER_KEY,
            name: () => i18n?.t('map_settings_weather_cloud'),
            opacity: 0.5,
            icon: <CloudIcon className={styles.icon} />,
            units: '%',
            fixed: 2,
            onlyGFS: true,
            checkValue: (value) => value,
        },
    ];
    layers.map((item) => {
        item.url = getWeatherUrl(item.id, type);
        item.maxNativeZoom = 3;
        item.maxZoom = 11;
        item.checked = false;

        return item;
    });
    return layers;
}

export function applyLayerUnits(layer, unitsSettings) {
    if (layer.key === TEMP_LAYER_KEY && unitsSettings.temp === TEMP_FAHRENHEIT) {
        return {
            ...layer,
            units: temperatureUnitsMap[TEMP_FAHRENHEIT].symbol,
            fixed: 0,
            checkValue: (value) => Math.round(celsiusToFahrenheit(value)),
        };
    }
    if (layer.key === WIND_LAYER_KEY) {
        const { speed, native } = windUnitsMap[unitsSettings.speed];

        return {
            ...layer,
            units: i18n?.t(native),
            checkValue: (value) => convertSpeedMS(value, speed),
        };
    }
    if (layer.key === PRECIP_LAYER_KEY && lengthUnitsMap[unitsSettings.len].converter.small !== 'm') {
        return {
            ...layer,
            units: i18n?.t('weather_precip_in'),
            hourlyUnits: () => i18n?.t('web:weather_precip_inh'),
            checkValue: mmToInches,
        };
    }
    if (layer.key === PRESS_LAYER_KEY) {
        const { native, fixed } = pressureUnitsMap[unitsSettings.press];

        return {
            ...layer,
            units: i18n?.t(native),
            fixed,
            checkValue: (value) => convertPressureHPa(value, unitsSettings.press),
        };
    }

    return layer;
}

export function disableLayers(item, wtx) {
    return (item.key === 'wind' || item.key === 'cloud') && wtx.weatherType === ECMWF_WEATHER_TYPE;
}

function getWeatherUrl(layer, type) {
    return `${process.env.REACT_APP_WEATHER_URL}${type}/tiles/${layer}/{time}/{z}/{x}/{y}.png`;
}

export function updateWeatherTime(wtx, hours) {
    const dt = new Date(wtx.weatherDate.getTime() + hours * 60 * 60 * 1000);
    wtx.setWeatherDate(dt);
}

// the forecast rows are keyed by utc, as the tiles are
export function dayFormatter(date) {
    const day = String(date.getUTCDate()).padStart(2, '0');
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    return month + day;
}

export function timeFormatter(date) {
    const hours = String(date.getUTCHours()).padStart(2, '0');
    return hours + ':00';
}

export const currentDiffHours = (ctx, weatherDate) =>
    Math.trunc(weatherDate.getTime() / (3600 * 1000)) - Math.trunc(new Date().getTime() / (3600 * 1000));

export function getBaseStep(diffHours, wtx) {
    if (wtx.weatherType === ECMWF_WEATHER_TYPE) {
        return Math.abs(diffHours) + new Date().getUTCHours() >= 120 ? 6 : 3;
    }
    if (wtx.weatherType === GFS_WEATHER_TYPE) {
        return Math.abs(diffHours) >= 24 ? 3 : 1;
    }
    return 0;
}

// align-backward (<0) align-forward (>0) else just align if needed
export function getAlignedStep({ direction = null, weatherDate = null, wtx, diffHours = null, date = null }) {
    if (!weatherDate) {
        weatherDate = wtx.weatherDate;
    }
    if (!diffHours) {
        diffHours = currentDiffHours(wtx, weatherDate);
    }
    if (!date) {
        date = weatherDate;
    }
    const baseStep = getBaseStep(diffHours, wtx);
    const baseStepWithDirection = direction < 0 ? -baseStep : direction > 0 ? +baseStep : 0;
    const newHoursUTC = new Date(date.getTime() + baseStepWithDirection * 3600 * 1000).getUTCHours();
    if (newHoursUTC % baseStep === 0) {
        return baseStepWithDirection;
    }
    const currentHoursUTC = date.getUTCHours();
    return direction < 0 ? -(currentHoursUTC % baseStep) : +(baseStep - (currentHoursUTC % baseStep));
}

export function openWeatherForecastDetails(wtx, key, source) {
    const newWeatherLayers = wtx.weatherLayers[source].map((layerItem) => {
        return {
            ...layerItem,
            showDetails: layerItem.key === key,
        };
    });
    wtx.setWeatherLayers((prev) => ({
        ...prev,
        [source]: newWeatherLayers,
    }));
}

export function clearShowDetailsFlag(wtx) {
    const newWeatherLayers = wtx.weatherLayers[wtx.weatherType].map((layerItem) => {
        if (layerItem.showDetails) {
            const newLayerItem = { ...layerItem };
            delete newLayerItem.showDetails;
            return newLayerItem;
        }
        return layerItem;
    });
    wtx.setWeatherLayers({ ...wtx.weatherLayers, [wtx.weatherType]: newWeatherLayers });
}

export const fetchDayForecast = async ({ lat, lon, wtx, setDayForecast = null }) => {
    const responseDay = await apiGet(`${process.env.REACT_APP_WEATHER_API_SITE}/weather-api/point-info`, {
        apiCache: true,
        params: {
            lat: Number(lat).toFixed(WEATHER_COORDS_DECIMALS),
            lon: Number(lon).toFixed(WEATHER_COORDS_DECIMALS),
            weatherType: wtx.weatherType,
        },
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
    });
    if (responseDay?.ok) {
        const forecast = await responseDay.json();
        localStorage.setItem(LOCAL_STORAGE_WEATHER_FORECAST_DAY, JSON.stringify(forecast));
        if (setDayForecast) {
            setDayForecast(forecast);
        }
    }
};

export const fetchWeekForecast = async ({ lat, lon, wtx, setWeekForecast = null }) => {
    const responseWeek = await apiGet(`${process.env.REACT_APP_WEATHER_API_SITE}/weather-api/point-info`, {
        apiCache: true,
        params: {
            lat: Number(lat).toFixed(WEATHER_COORDS_DECIMALS),
            lon: Number(lon).toFixed(WEATHER_COORDS_DECIMALS),
            weatherType: wtx.weatherType,
            week: true,
        },
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
    });
    if (responseWeek?.ok) {
        const forecast = await responseWeek.json();
        localStorage.setItem(LOCAL_STORAGE_WEATHER_FORECAST_WEEK, JSON.stringify(forecast));
        if (setWeekForecast) {
            setWeekForecast(forecast);
        }
    }
};

export function changedWeatherType(weatherType) {
    if (weatherType) {
        const type = localStorage.getItem(LOCAL_STORAGE_WEATHER_TYPE);
        if (type !== weatherType) {
            localStorage.setItem(LOCAL_STORAGE_WEATHER_TYPE, weatherType);
            return true;
        }
    }
    return false;
}

const WeatherManager = {
    getLayers,
};

export default WeatherManager;
