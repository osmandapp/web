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
    mmToInches,
    PRECIP_IN,
    precipUnitsMap,
    pressureUnitsMap,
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
        },
        {
            id: 'precip',
            key: PRECIP_LAYER_KEY,
            name: () => i18n?.t('map_settings_weather_precip'),
            opacity: 0.7,
            icon: <PrecipitationIcon className={styles.icon} />,
        },
        {
            id: 'wind',
            key: WIND_LAYER_KEY,
            name: () => i18n?.t('map_settings_weather_wind'),
            opacity: 0.6,
            icon: <WindIcon className={styles.icon} />,
            onlyGFS: true,
        },
        {
            id: 'pressure',
            key: PRESS_LAYER_KEY,
            name: () => i18n?.t('map_settings_weather_air_pressure'),
            opacity: 0.6,
            icon: <PressureIcon className={styles.icon} />,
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
    if (layer.key === TEMP_LAYER_KEY) {
        const { symbol, fixed } = temperatureUnitsMap[unitsSettings.temp];

        return {
            ...layer,
            units: symbol,
            fixed,
            checkValue: (value) =>
                unitsSettings.temp === TEMP_FAHRENHEIT ? Math.round(celsiusToFahrenheit(value)) : value,
        };
    }
    if (layer.key === WIND_LAYER_KEY) {
        const { speed, native } = windUnitsMap[unitsSettings.wind];

        return {
            ...layer,
            units: i18n?.t(native),
            fixed: 0,
            checkValue: (value) => convertSpeedMS(value, speed),
        };
    }
    if (layer.key === PRECIP_LAYER_KEY) {
        const { native, hourly, fixed } = precipUnitsMap[unitsSettings.precip];

        return {
            ...layer,
            units: i18n?.t(native),
            hourlyUnits: i18n?.t(hourly),
            fixed,
            checkValue: (value) => (unitsSettings.precip === PRECIP_IN ? mmToInches(value) : value),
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

export function normalizePrecipValue(key, value) {
    if (key === PRECIP_LAYER_KEY && value < 0) {
        return Math.abs(value);
    }

    return value;
}

export function getPrecipAmount(forecast, index) {
    const rate = forecast[index][PRECIP_LAYER_KEY];
    if (rate === undefined) {
        return undefined;
    }
    const start = Math.min(index, forecast.length - 2);
    const stepHours = (forecast[start + 1].ts - forecast[start]?.ts) / (3600 * 1000);

    return normalizePrecipValue(PRECIP_LAYER_KEY, rate) * stepHours;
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
