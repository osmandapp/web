import {
    applyLayerUnits,
    dayFormatter,
    ECMWF_WEATHER_TYPE,
    GFS_WEATHER_TYPE,
    getAlignedStep,
    getBaseStep,
    getPrecipAmount,
    getSavedWeekForecast,
    getWeatherLayers,
    LOCAL_STORAGE_WEATHER_FORECAST_WEEK,
    timeFormatter,
} from '@map/manager/WeatherManager';

const gfs = { weatherType: GFS_WEATHER_TYPE };
const ecmwf = { weatherType: ECMWF_WEATHER_TYPE };

test('the forecast row is looked up by the utc day and hour', () => {
    const date = new Date('2026-09-08T22:00:00Z');
    date.getDate = () => 9; // east of utc the same moment is already the next day

    expect(`${dayFormatter(date)} ${timeFormatter(date)}`).toBe('0908 22:00');
});

describe('getBaseStep', () => {
    beforeEach(() => {
        jest.useFakeTimers().setSystemTime(new Date('2026-09-08T10:00:00Z'));
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    test('the step grows with the distance from now', () => {
        expect(getBaseStep(23, gfs)).toBe(1);
        expect(getBaseStep(24, gfs)).toBe(3);
        // ecmwf counts the five days from the start of the current day, not from now
        expect(getBaseStep(109, ecmwf)).toBe(3);
        expect(getBaseStep(110, ecmwf)).toBe(6);
    });
});

describe('getAlignedStep', () => {
    const at = (hoursUTC) => new Date(Date.UTC(2026, 8, 10, hoursUTC));
    const step = (direction, hoursUTC) =>
        getAlignedStep({ direction, weatherDate: at(hoursUTC), wtx: gfs, diffHours: 30 }); // 3-hour step

    test('an hour off the grid is pulled onto it, an aligned one moves by a whole step', () => {
        expect(step(0, 12)).toBe(0);
        expect(step(0, 13)).toBe(2);
        expect(step(+1, 12)).toBe(3);
        expect(step(+1, 13)).toBe(2);
        expect(step(-1, 12)).toBe(-3);
        expect(step(-1, 13)).toBe(-1);
    });

    test('every hour is on the grid while the forecast is hourly', () => {
        const hourly = (direction) => getAlignedStep({ direction, weatherDate: at(13), wtx: gfs, diffHours: 5 });

        expect(hourly(0)).toBe(0);
        expect(hourly(+1)).toBe(1);
        expect(hourly(-1)).toBe(-1);
    });
});

describe('weather units', () => {
    const DEFAULT_UNITS = { len: 'si_km_m', speed: 'si_kmh', temp: 'celsius', precip: 'mm', wind: 'ms', press: 'mmhg' };
    const layerIn = (key, unitsSettings) => {
        const layer = getWeatherLayers(GFS_WEATHER_TYPE).find((l) => l.key === key);

        return applyLayerUnits(layer, { ...DEFAULT_UNITS, ...unitsSettings });
    };
    const show = (key, value, unitsSettings) => {
        const { checkValue, fixed, units } = layerIn(key, unitsSettings);

        return `${checkValue(value).toFixed(fixed)} ${units}`;
    };

    test('the temperature follows its own unit, Fahrenheit is a whole number as on Android', () => {
        expect(show('temp', 15.24, { temp: 'celsius' })).toBe('15.2 °C');
        expect(show('temp', 15.24, { temp: 'fahrenheit' })).toBe('59 °F');
        expect(show('temp', 15.5, { temp: 'fahrenheit' })).toBe('60 °F');
        expect(show('temp', -40, { temp: 'fahrenheit' })).toBe('-40 °F');
        expect(show('temp', -18, { temp: 'fahrenheit' })).toBe('0 °F');
        expect(show('cloud', 50, { temp: 'fahrenheit' })).toBe('50.00 %');
    });

    test('the wind follows its own unit and not the unit of speed, a whole number as on Android', () => {
        expect(show('wind', 10, { wind: 'ms', speed: 'si_mph' })).toBe('10 weather_wind_ms');
        expect(show('wind', 10, { wind: 'kmh' })).toBe('36 weather_wind_kmh');
        expect(show('wind', 10, { wind: 'mph' })).toBe('22 weather_wind_mph');
        expect(show('wind', 10, { wind: 'kn' })).toBe('19 weather_wind_kn');
    });

    test('the precipitation follows its own unit and not the unit of length, a light rain in inches is not zero', () => {
        expect(show('precip', 25.4, { precip: 'mm', len: 'si_mi_feet' })).toBe('25.40 weather_precip_mm');
        expect(show('precip', 25.4, { precip: 'in' })).toBe('1.000 weather_precip_in');
        expect(show('precip', 0.1, { precip: 'in' })).toBe('0.004 weather_precip_in');
        expect(layerIn('precip', { precip: 'mm' }).hourlyUnits).toBe('web:weather_precip_mmh');
        expect(layerIn('precip', { precip: 'in' }).hourlyUnits).toBe('web:weather_precip_inh');
    });

    test('the pressure comes in hPa and follows its own unit, with the precision of Android', () => {
        expect(show('press', 1013.25, { press: 'mmhg' })).toBe('760 weather_pressure_mmhg');
        expect(show('press', 1022, { press: 'mmhg' })).toBe('767 weather_pressure_mmhg');
        expect(show('press', 1022.6, { press: 'hpa' })).toBe('1023 weather_pressure_hpa');
        expect(show('press', 1013.25, { press: 'inhg' })).toBe('29.9 weather_pressure_inhg');
    });
});

test('the precipitation of a row is its hourly rate for all the hours until the next row', () => {
    const row = (hoursUTC, precip) => ({ ts: Date.UTC(2026, 8, 10, hoursUTC), precip });
    const forecast = [row(0, 0.5), row(3), row(6, -0.2), row(9, 1), row(15, 0.5)];

    expect(forecast.map((_, index) => getPrecipAmount(forecast, index))).toEqual([
        1.5,
        undefined, // a row without a value does not spoil the total of the day
        expect.closeTo(0.6), // a negative rate is shown without the sign, as in the forecast table
        6, // the ecmwf forecast ends with 6-hour steps
        3, // no next row, the step is taken from the previous one
    ]);
});

describe('getSavedWeekForecast', () => {
    test('only a saved list of forecast rows is restored', () => {
        expect(getSavedWeekForecast()).toBeNull();

        const save = (value) => localStorage.setItem(LOCAL_STORAGE_WEATHER_FORECAST_WEEK, value);

        save('not a json');
        expect(getSavedWeekForecast()).toBeNull();

        save(JSON.stringify([{ temp: 1 }]));
        expect(getSavedWeekForecast()).toBeNull();

        save(JSON.stringify([{ ts: 1, temp: 1 }]));
        expect(getSavedWeekForecast()).toEqual([{ ts: 1, temp: 1 }]);
    });
});
