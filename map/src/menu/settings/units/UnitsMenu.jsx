import React from 'react';
import { useTranslation } from 'react-i18next';
import { ReactComponent as UnitsLengthIcon } from '../../../assets/icons/ic_action_ruler_unit.svg';
import { ReactComponent as UnitsSpeedIcon } from '../../../assets/icons/ic_action_speed.svg';
import { ReactComponent as UnitsTemperatureIcon } from '../../../assets/icons/ic_action_thermometer.svg';
import { ReactComponent as UnitsPrecipIcon } from '../../../assets/icons/ic_action_precipitation.svg';
import { ReactComponent as UnitsWindIcon } from '../../../assets/icons/ic_action_wind.svg';
import { ReactComponent as UnitsPressureIcon } from '../../../assets/icons/ic_action_air_pressure.svg';
import UnitsMenuItem from './UnitsMenuItem';
import SimpleDivider from '../../../frame/components/dividers/SimpleDivider';
import SubTitleMenu from '../../../frame/components/titles/SubTitleMenu';
import {
    PRECIP_IN,
    PRECIP_MM,
    PRESS_HPA,
    PRESS_INHG,
    PRESS_MMHG,
    TEMP_CELSIUS,
    TEMP_FAHRENHEIT,
    WIND_KMH,
    WIND_KNOTS,
    WIND_MPH,
    WIND_MS,
} from './UnitsConverter';

export const units = {
    len: {
        type: 'len',
        title: 'unit_of_length',
        icon: <UnitsLengthIcon />,
        list: {
            si_km_m: 'si_km_m',
            si_mi_feet: 'si_mi_feet',
            si_mi_meters: 'si_mi_meters',
            si_mi_yard: 'si_mi_yard',
            si_nm_mt: 'si_nm_mt',
            si_nm_ft: 'si_nm_ft',
        },
        defaultValue: getDefaultLength(),
    },
    speed: {
        type: 'speed',
        title: 'default_speed_system',
        icon: <UnitsSpeedIcon />,
        list: {
            si_kmh: 'si_kmh',
            si_mph: 'si_mph',
            si_m_s: 'si_m_s',
            si_min_m: 'si_min_m',
            si_min_km: 'si_min_km',
            si_nm_h: 'si_nm_h',
        },
        defaultValue: getDefaultSpeed(),
    },
    temp: {
        type: 'temp',
        title: 'map_settings_weather_temp',
        icon: <UnitsTemperatureIcon />,
        list: {
            [TEMP_CELSIUS]: 'weather_temperature_celsius',
            [TEMP_FAHRENHEIT]: 'weather_temperature_fahrenheit',
        },
        defaultValue: TEMP_CELSIUS,
    },
    precip: {
        type: 'precip',
        title: 'map_settings_weather_precip',
        icon: <UnitsPrecipIcon />,
        list: {
            [PRECIP_MM]: 'weather_precip_milimeters',
            [PRECIP_IN]: 'weather_precip_inches',
        },
        defaultValue: PRECIP_MM,
    },
    wind: {
        type: 'wind',
        title: 'map_settings_weather_wind',
        icon: <UnitsWindIcon />,
        list: {
            [WIND_MS]: 'weather_wind_meters_per_second',
            [WIND_KMH]: 'weather_wind_kilimeters_per_hour',
            [WIND_MPH]: 'weather_wind_miles_per_hour',
            [WIND_KNOTS]: 'weather_wind_knots',
        },
        defaultValue: WIND_MS,
    },
    press: {
        type: 'press',
        title: 'map_settings_weather_air_pressure',
        icon: <UnitsPressureIcon />,
        list: {
            [PRESS_HPA]: 'weather_pressure_hectopascals',
            [PRESS_MMHG]: 'weather_pressure_millimeters_of_mercury',
            [PRESS_INHG]: 'weather_pressure_inches_of_mercury',
        },
        defaultValue: PRESS_MMHG,
    },
};

export function getDefaultLength() {
    return 'si_km_m';
}

export function getDefaultSpeed() {
    return 'si_kmh';
}

export default function UnitsMenu() {
    const { t } = useTranslation();

    return (
        <>
            <UnitsList list={[units.len, units.speed]} />
            <SimpleDivider />
            <SubTitleMenu text={t('shared_string_weather')} />
            <UnitsList list={[units.temp, units.precip, units.wind, units.press]} />
        </>
    );
}

function UnitsList({ list }) {
    return list.map((unit, ind) => (
        <UnitsMenuItem key={'unit-item' + unit.type} unit={unit} isLastItem={ind === list.length - 1} />
    ));
}
