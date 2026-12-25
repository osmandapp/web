import convert from 'convert-units';

export const speedUnitsMap = {
    si_kmh: { native: 'km_h', converter: 'km/h' },
    si_mph: { native: 'mile_per_hour' },
    si_m_s: { native: 'm_s', converter: 'm/s' },
    si_min_m: { native: 'min_mile' },
    si_min_km: { native: 'min_km' },
    si_nm_h: { native: 'nm_h', converter: 'knot' },
};

export const lengthUnitsMap = {
    si_km_m: { native: { small: 'm', large: 'km' }, converter: { small: 'm', large: 'km' } },
    si_mi_feet: { native: { small: 'foot', large: 'mile' }, converter: { small: 'ft', large: 'mi' } },
    si_mi_meters: { native: { small: 'm', large: 'mile' }, converter: { small: 'm', large: 'mi' } },
    si_mi_yard: { native: { small: 'yd', large: 'mile' }, converter: { small: 'yd', large: 'mi' } },
    si_nm_mt: { native: { small: 'm', large: 'nmi' }, converter: { small: 'm', large: 'nmi' } },
    si_nm_ft: { native: { small: 'foot', large: 'nmi' }, converter: { small: 'ft', large: 'nmi' } },
};

export const TEMP_CELSIUS = 'celsius';
export const TEMP_FAHRENHEIT = 'fahrenheit';

export const temperatureUnitsMap = {
    [TEMP_CELSIUS]: { symbol: '°C', fixed: 1 },
    [TEMP_FAHRENHEIT]: { symbol: '°F', fixed: 0 },
};

export const PRECIP_MM = 'mm';
export const PRECIP_IN = 'in';

export const precipUnitsMap = {
    [PRECIP_MM]: { native: 'weather_precip_mm', hourly: 'web:weather_precip_mmh', fixed: 2 },
    [PRECIP_IN]: { native: 'weather_precip_in', hourly: 'web:weather_precip_inh', fixed: 3 },
};

export const WIND_MS = 'ms';
export const WIND_KMH = 'kmh';
export const WIND_MPH = 'mph';
export const WIND_KNOTS = 'kn';

export const windUnitsMap = {
    [WIND_MS]: { speed: 'si_m_s', native: 'weather_wind_ms' },
    [WIND_KMH]: { speed: 'si_kmh', native: 'weather_wind_kmh' },
    [WIND_MPH]: { speed: 'si_mph', native: 'weather_wind_mph' },
    [WIND_KNOTS]: { speed: 'si_nm_h', native: 'weather_wind_kn' },
};

export const PRESS_HPA = 'hpa';
export const PRESS_MMHG = 'mmhg';
export const PRESS_INHG = 'inhg';

export const pressureUnitsMap = {
    [PRESS_HPA]: { native: 'weather_pressure_hpa', fixed: 0 },
    [PRESS_MMHG]: { native: 'weather_pressure_mmhg', fixed: 0 },
    [PRESS_INHG]: { native: 'weather_pressure_inhg', fixed: 1 },
};

export const LARGE_UNIT = 'large';
export const SMALL_UNIT = 'small';

const MIN_VALUE_IN_LARGE_UNIT = { km: 0.999, mile: 0.249, nmi: 0.99 };

/**
 * Converts speed from meters per second (m/s) to the specified target unit.
 *
 * @param {number} value - Speed value in meters per second (m/s).
 * @param {string} toUnit - Target unit (one of the predefined keys in speedUnitsMap).
 * @returns {number|null} - Converted speed value in the requested unit.
 * @throws {Error} - If the target unit is unsupported.
 */
export function convertSpeedMS(value, toUnit) {
    if (!value && value !== 0) {
        return null;
    }

    if (toUnit === 'si_m_s') {
        return value;
    }

    if (toUnit === 'si_mph') {
        return convert(value).from('m/s').to('km/h') / 1.60934; // Convert m/s → km/h → mph
    }

    if (toUnit === 'si_min_m') {
        const milesPerHour = convert(value).from('m/s').to('km/h') / 1.60934; // Convert m/s → km/h → mph
        return milesPerHour > 0 ? 60 / milesPerHour : null; // Convert to min/mi
    }

    if (toUnit === 'si_min_km') {
        const kmPerHour = convert(value).from('m/s').to('km/h'); // Convert m/s → km/h
        return kmPerHour > 0 ? 60 / kmPerHour : null; // Convert to min/km
    }

    const units = speedUnitsMap[toUnit].converter;

    if (!units) {
        throw new Error(`Unsupported unit: ${toUnit}`);
    }

    return convert(value).from('m/s').to(units);
}

/**
 * Converts length from meters (m) to the specified target unit.
 *
 * @param {number} value - Length value in meters (m).
 * @param {string} toUnit - Target unit (one of the predefined keys in lengthUnitsMap).
 * @param {string} type
 * @returns {number|null} - Converted length value in the requested unit.
 * @throws {Error} - If the target unit is unsupported.
 */
export function convertMeters(value, toUnit, type = SMALL_UNIT) {
    if (!value && value !== 0) {
        return null;
    }

    const unit = lengthUnitsMap[toUnit].converter;

    if (!unit) {
        throw new Error(`Unsupported unit: ${toUnit}`);
    }
    const target = unit[type];

    if (target === 'nmi') {
        return value / 1852;
    }

    return convert(value).from('m').to(target);
}

export function getUnitSymbol(key, t) {
    const native = (precipUnitsMap[key] ?? windUnitsMap[key] ?? pressureUnitsMap[key])?.native;

    return temperatureUnitsMap[key]?.symbol ?? (native && t(native));
}

export function getUnitLabel(unit, key, t) {
    const label = t(unit.list[key]);
    const symbol = getUnitSymbol(key, t);

    return symbol ? `${label} (${symbol})` : label;
}

export function celsiusToFahrenheit(value) {
    return convert(value).from('C').to('F');
}

export function mmToInches(value) {
    return convert(value).from('mm').to('in');
}

export function convertPressureHPa(value, toUnit) {
    if (toUnit === PRESS_HPA) {
        return value;
    }
    const mmHg = convert(value).from('hPa').to('torr');

    return toUnit === PRESS_INHG ? mmToInches(mmHg) : mmHg;
}

export function graphUnits(unitsSettings) {
    const large = convertMeters(1, unitsSettings.len, LARGE_UNIT);
    const small = convertMeters(1, unitsSettings.len, SMALL_UNIT);

    return {
        distance: (meters) => meters * large,
        largeToSmall: (value) => (value / large) * small,
        elevation: (meters) => (meters === null ? null : meters * small),
        speed: (metersPerSecond) =>
            metersPerSecond === null ? null : convertSpeedMS(metersPerSecond, unitsSettings.speed),
    };
}

export function getSmallLengthUnit(ctx) {
    return lengthUnitsMap[ctx.unitsSettings.len].native.small;
}

export function isSmallLengthUnitFeet(ctx) {
    return getSmallLengthUnit(ctx) === lengthUnitsMap.si_mi_feet.native.small;
}

export function getLargeLengthUnit(ctx) {
    return lengthUnitsMap[ctx.unitsSettings.len].native.large;
}

export function formatLength(meters, ctx, t) {
    const largeUnit = getLargeLengthUnit(ctx);
    const value = convertMeters(meters, ctx.unitsSettings.len, LARGE_UNIT);
    if (value <= MIN_VALUE_IN_LARGE_UNIT[largeUnit]) {
        return `${Math.round(convertMeters(meters, ctx.unitsSettings.len))} ${t(getSmallLengthUnit(ctx))}`;
    }
    let digits = 2;
    if (value >= 100) {
        digits = 0;
    } else if (value > 9.99) {
        digits = 1;
    }

    return `${Number(value.toFixed(digits))} ${t(largeUnit)}`;
}

export function getSpeedUnit(ctx) {
    return speedUnitsMap[ctx.unitsSettings.speed].native;
}
