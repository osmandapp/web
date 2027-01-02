import { Box, Slider, Typography } from '@mui/material';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { ReactComponent as SearchIcon } from '../../assets/icons/ic_action_search_dark.svg';
import { ReactComponent as AreaIcon } from '../../assets/icons/ic_action_ruler_circle.svg';
import { ReactComponent as InfoIcon } from '../../assets/icons/ic_action_info_outlined.svg';
import AppContext from '../../context/AppContext';
import ReachabilityContext from '../../context/ReachabilityContext';
import HeaderNoUnderline from '../../frame/components/header/HeaderNoUnderline';
import SelectItem from '../../frame/components/items/SelectItem';
import SelectItemWithoutOptions from '../../frame/components/items/SelectItemWithoutOptions';
import SimpleItemWithRightInfo from '../../frame/components/items/SimpleItemWithRightInfo';
import TextWithLeftIcon from '../../frame/components/other/TextWithLeftIcon';
import ThickDivider from '../../frame/components/dividers/ThickDivider';
import OverlayLinearProgress from '../../frame/components/progress/OverlayLinearProgress';
import { HEADER_SIZE, MENU_INFO_CLOSE_SIZE } from '../../manager/GlobalManager';
import TracksManager from '../../manager/track/TracksManager';
import {
    AIRCRAFT,
    decodeField,
    DRIVE_MAX_MINUTES,
    HEIGHT_COLORS,
    HEIGHT_LIMITS,
    isGlide,
    maxMinutes,
    MODE_DRIVE,
    MODE_GLIDE,
    MODE_WALK,
    MODE_WALK_ROADS,
    MODE_WALK_TERRAIN,
    reachabilityMode,
    reachedArea,
    reachabilityProfile,
    TIME_COLORS,
} from '../../map/util/Reachability';
import { abortApiRequest, apiGet } from '../../util/HttpApi';
import { useWindowSize } from '../../util/hooks/useWindowSize';
import {
    convertMeters,
    convertSpeedMS,
    formatSmallLength,
    getLargeLengthUnit,
    getSpeedUnit,
    LARGE_UNIT,
} from '../settings/units/UnitsConverter';
import gStyles from '../gstylesmenu.module.css';
import NavigationSettings from '../navigation/NavigationSettings';
import travelStyles from '../travel/travel.module.css';
import styles from './reachability.module.css';

const REACHABILITY_URL = `${process.env.REACT_APP_ROUTING_API_SITE}/routing/reachability`;
const REACHABILITY_REQUEST = 'reachability';
const ERROR_UNKNOWN = 'unknown';
const OSMAND_ROUTER = 'osmand';

const MODES = {
    [MODE_WALK]: 'web:reachability_walk',
    [MODE_DRIVE]: 'web:reachability_drive',
    [MODE_GLIDE]: 'web:reachability_glide',
};

const WALK_MODES = {
    [MODE_WALK]: 'web:reachability_walk_all',
    [MODE_WALK_ROADS]: 'web:reachability_walk_roads',
    [MODE_WALK_TERRAIN]: 'web:reachability_walk_terrain',
};

const NOTES = {
    [MODE_WALK]: 'web:reachability_walk_note',
    [MODE_WALK_ROADS]: 'web:reachability_walk_roads_note',
    [MODE_WALK_TERRAIN]: 'web:reachability_walk_terrain_note',
    [MODE_DRIVE]: 'web:reachability_roads_note',
    [MODE_GLIDE]: 'web:reachability_glide_note',
};

const ERRORS = {
    busy: 'web:reachability_error_busy',
    no_road: 'web:reachability_error_no_road',
    no_heights: 'web:reachability_error_no_heights',
    no_maps: 'web:reachability_error_no_maps',
    too_low: 'web:reachability_error_too_low',
    [ERROR_UNKNOWN]: 'web:reachability_error_unknown',
};

export default function ReachabilityMenu() {
    const ctx = useContext(AppContext);
    const rtx = useContext(ReachabilityContext);

    const { t } = useTranslation();

    const [, height] = useWindowSize();

    const [draft, setDraft] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [openSettings, setOpenSettings] = useState(false);

    const {
        openReachability,
        reachabilityPoint: point,
        reachabilityField: field,
        reachabilitySettings: settings,
    } = rtx;
    const glide = isGlide(settings.mode);
    const mode = reachabilityMode(settings);
    const profile = reachabilityProfile(settings);
    const routerReady = ctx.routeObject.isReady();
    const profileParams = profile ? ctx.routeObject.getParams(osmandProfile(profile)) : null;
    const routeMode = profile ? TracksManager.formatRouteMode({ profile, params: profileParams }) : null;
    const requestKey = JSON.stringify([
        point,
        mode,
        routeMode,
        ...(glide ? [settings.aircraft, settings.altitude, settings.windSpeed, settings.windFrom] : []),
    ]);

    useEffect(() => {
        if (!openReachability || !point || (profile && !routerReady)) {
            return;
        }
        if (field?.requestKey === requestKey && (glide || field.minutes >= settings.minutes)) {
            abortApiRequest(REACHABILITY_REQUEST);
            setLoading(false);
            setError(null);
            return;
        }
        let ignore = false;
        setLoading(true);
        setError(null);
        loadField().then((result) => {
            if (ignore) {
                return;
            }
            setLoading(false);
            setError(result.error ?? null);
            rtx.setReachabilityField(result.error ? null : result);
        });

        return () => {
            ignore = true;
            abortApiRequest(REACHABILITY_REQUEST);
        };
    }, [openReachability, requestKey, settings.minutes, routerReady]);

    const shown = { ...settings, ...draft };

    const area = useMemo(() => (field ? reachedArea(field, settings) : null), [field, settings.mode, settings.minutes]);

    async function loadField() {
        const params = { lat: point.lat, lon: point.lng, mode, ...modeParams() };
        const response = await apiGet(REACHABILITY_URL, { params, abortControllerKey: REACHABILITY_REQUEST });
        if (!response?.data?.image) {
            return { error: ERRORS[response?.data?.error] ? response.data.error : ERROR_UNKNOWN };
        }

        return { ...(await decodeField(response.data)), requestKey, minutes: settings.minutes };
    }

    function modeParams() {
        if (!glide) {
            return { limit: settings.minutes * 60, ...(routeMode && { routeMode }) };
        }
        const { ratio, airspeed, margin } = AIRCRAFT[settings.aircraft];

        return {
            ratio,
            airspeed,
            margin,
            altitude: settings.altitude,
            windSpeed: settings.windSpeed,
            windFrom: settings.windFrom,
        };
    }

    function change(values) {
        rtx.setReachabilitySettings((prev) => ({ ...prev, ...values }));
    }

    function selectMode(values) {
        const next = { ...settings, ...values };
        if (reachabilityMode(next) === mode && reachabilityProfile(next) === profile) {
            return;
        }
        rtx.setReachabilityField(null);
        setOpenSettings(false);
        change({ ...values, minutes: Math.min(next.minutes, maxMinutes(next)) });
    }

    function close() {
        ctx.setInfoBlockWidth(`${MENU_INFO_CLOSE_SIZE}px`);
        ctx.setCurrentObjectType(null);
        rtx.setReachabilityPoint(null);
        rtx.setReachabilityField(null);
        setError(null);
        rtx.setOpenReachability(false);
    }

    function formatArea(squareMeters) {
        const large = convertMeters(1, ctx.unitsSettings.len, LARGE_UNIT);
        const value = squareMeters * large * large;

        return `${value < 10 ? value.toFixed(1) : Math.round(value)} ${t(getLargeLengthUnit(ctx))}²`;
    }

    const slider = ({ key, title, min, max, step, format }) => (
        <Box className={travelStyles.sliderContainer} key={key}>
            <div className={travelStyles.sliderHeader}>
                <Typography className={travelStyles.sliderTitle}>{title}</Typography>
                <Typography className={travelStyles.sliderValue}>{format(shown[key])}</Typography>
            </div>
            <Slider
                id={`se-reachability-${key}`}
                value={shown[key]}
                min={min}
                max={max}
                step={step}
                onChange={(e, value) => setDraft({ [key]: value })}
                onChangeCommitted={(e, value) => {
                    setDraft({});
                    change({ [key]: value });
                }}
                valueLabelDisplay="off"
            />
        </Box>
    );

    const minutesUnit = t('shared_string_minute_lowercase');
    const colors = glide ? HEIGHT_COLORS : TIME_COLORS;
    const labels = glide
        ? ['0', ...HEIGHT_LIMITS.map((limit) => Math.round(convertMeters(limit, ctx.unitsSettings.len))), '']
        : [...TIME_COLORS, null].map((color, i) => Math.round((settings.minutes * i) / TIME_COLORS.length));

    return (
        <Box sx={{ height: `${height - HEADER_SIZE}px` }} className={gStyles.scrollMainBlock}>
            <HeaderNoUnderline title={t('web:reachability')} onClose={close} titleId="se-reachability-menu-name" />
            {loading && <OverlayLinearProgress id="se-reachability-progress" />}
            <SelectItem
                title={t('web:reachability_mode')}
                value={settings.mode}
                options={Object.keys(MODES)}
                getOptionLabel={(key) => t(MODES[key])}
                getOptionValue={(key) => key}
                onSelect={(key) => selectMode({ mode: key })}
            />
            {settings.mode === MODE_WALK && (
                <SelectItem
                    title={t('web:reachability_walk_where')}
                    value={settings.walkMode}
                    options={Object.keys(WALK_MODES)}
                    getOptionLabel={(key) => t(WALK_MODES[key])}
                    getOptionValue={(key) => key}
                    onSelect={(key) => selectMode({ mode: MODE_WALK, walkMode: key })}
                />
            )}
            {settings.mode === MODE_DRIVE && (
                <SelectItem
                    title={t('web:reachability_profile')}
                    value={settings.driveProfile}
                    options={Object.keys(DRIVE_MAX_MINUTES)}
                    getOptionLabel={(key) => ctx.routeObject.getProfile(osmandProfile(key)).name}
                    getOptionValue={(key) => key}
                    onSelect={(key) => selectMode({ mode: MODE_DRIVE, driveProfile: key })}
                />
            )}
            {profile && (
                <SelectItemWithoutOptions
                    id="se-reachability-profile-settings"
                    title={t('web:reachability_profile_settings')}
                    value={
                        ctx.routeObject.isParamsChanged({ ...osmandProfile(profile), params: profileParams })
                            ? t('shared_string_modified')
                            : ''
                    }
                    onClick={() => setOpenSettings(true)}
                    disabled={!routerReady}
                    endIcon={<ChevronRightIcon sx={{ color: 'var(--text-secondary)' }} />}
                />
            )}
            {profile && openSettings && (
                <NavigationSettings
                    key={profile}
                    geoRouter={profileRouter(ctx.routeObject, profile)}
                    setOpenSettings={setOpenSettings}
                />
            )}
            {!glide &&
                slider({
                    key: 'minutes',
                    title: t('web:reachability_time'),
                    min: 5,
                    max: maxMinutes(settings),
                    step: 5,
                    format: (value) => `${value} ${minutesUnit}`,
                })}
            {glide && (
                <>
                    <SelectItem
                        title={t('web:reachability_aircraft')}
                        value={settings.aircraft}
                        options={Object.keys(AIRCRAFT)}
                        getOptionLabel={(key) => `${t(AIRCRAFT[key].name)} · 1:${AIRCRAFT[key].ratio}`}
                        getOptionValue={(key) => key}
                        onSelect={(aircraft) => change({ aircraft })}
                    />
                    {slider({
                        key: 'altitude',
                        title: t('altitude'),
                        min: 100,
                        max: 6000,
                        step: 100,
                        format: (value) => formatSmallLength(value, ctx, t),
                    })}
                    {slider({
                        key: 'windSpeed',
                        title: t('map_settings_weather_wind'),
                        min: 0,
                        max: 20,
                        step: 1,
                        format: (value) =>
                            `${Math.round(convertSpeedMS(value, windUnits(ctx)))} ${t(getSpeedUnit({ unitsSettings: { speed: windUnits(ctx) } }))}`,
                    })}
                    {shown.windSpeed > 0 &&
                        slider({
                            key: 'windFrom',
                            title: t('web:reachability_wind_from'),
                            min: 0,
                            max: 345,
                            step: 15,
                            format: (value) => `${value}°`,
                        })}
                </>
            )}
            <ThickDivider mt={8} mb={0} />
            {!point && <TextWithLeftIcon icon={<SearchIcon />} text={t('web:reachability_click_map_hint')} />}
            {error && (
                <Typography id="se-reachability-error" className={styles.message}>
                    {t(ERRORS[error])}
                </Typography>
            )}
            {field && (
                <>
                    <SimpleItemWithRightInfo
                        icon={<AreaIcon />}
                        name={t('web:reachability_area')}
                        rightText={formatArea(area)}
                    />
                    <Box className={styles.palette}>
                        {colors.map((color) => (
                            <div key={color} style={{ backgroundColor: color }} />
                        ))}
                    </Box>
                    <Box className={styles.paletteLabels}>
                        {labels.map((label, i) => (
                            <span key={i}>{label}</span>
                        ))}
                    </Box>
                    {(field.clipped || field.incomplete) && (
                        <Typography className={styles.message}>{t('web:reachability_incomplete')}</Typography>
                    )}
                </>
            )}
            <TextWithLeftIcon icon={<InfoIcon />} text={t(NOTES[mode])} />
        </Box>
    );
}

function osmandProfile(profile) {
    return { type: OSMAND_ROUTER, router: OSMAND_ROUTER, profile };
}

function profileRouter(geoRouter, profile) {
    const target = osmandProfile(profile);

    return {
        getProfile: () => geoRouter.getProfile(target),
        getParams: () => geoRouter.getParams(target),
        getResetParams: () => geoRouter.getResetParams(target),
        isParamsChanged: ({ params }) => geoRouter.isParamsChanged({ ...target, params }),
        onParamsChanged: ({ params }) => geoRouter.onParamsChanged({ ...target, params }),
        getEffectDeps: () => geoRouter.getEffectDeps(),
        getRoute: () => null,
    };
}

function windUnits(ctx) {
    return convertSpeedMS(0, ctx.unitsSettings.speed) === null ? 'si_m_s' : ctx.unitsSettings.speed;
}
