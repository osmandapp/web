import React, { useContext, useEffect, useState } from 'react';
import { Box, Slider, Typography } from '@mui/material';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import AppContext from '../../../context/AppContext';
import LoginContext from '../../../context/LoginContext';
import HeaderWithUnderline from '../../../frame/components/header/HeaderWithUnderline';
import PrimaryBtn from '../../../frame/components/btns/PrimaryBtn';
import SimpleItemWithSwitch from '../../../frame/components/items/SimpleItemWithSwitch';
import SimpleItemWithRightIcon from '../../../frame/components/items/SimpleItemWithRightIcon';
import DefaultItem from '../../../frame/components/items/DefaultItem';
import ThickDivider from '../../../frame/components/dividers/ThickDivider';
import DividerWithMargin from '../../../frame/components/dividers/DividerWithMargin';
import ColorBlock from '../../../frame/components/other/ColorBlock';
import OverlayLinearProgress from '../../../frame/components/progress/OverlayLinearProgress';
import ColorSelectionPanel from '../favorite/structure/ColorSelectionPanel';
import { getShapeSvg } from '../favorite/structure/WptIconPreview';
import { BACKGROUND_WPT_SHAPE_CIRCLE } from '../../../map/markers/MarkerOptions';
import { PROFILE_LINE } from '../../../manager/track/TracksManager';
import {
    getEffectiveTrackAppearance,
    getAppearanceTrack,
    getCloudTrackAppearance,
    getGpxTrackAppearance,
    isCustomTrackWidth,
    setTrackAppearancePreview,
    TRACK_WIDTH_BOLD,
    TRACK_WIDTH_CUSTOM_MAX,
    TRACK_WIDTH_CUSTOM_MIN,
    TRACK_WIDTH_MEDIUM,
    TRACK_WIDTH_THIN,
} from '../../../manager/track/TrackAppearanceManager';
import { saveTrackAppearance } from '../../../manager/track/SaveTrackManager';
import useExitGuard, { guardExit } from '../../../util/hooks/useExitGuard';
import { isSameColor, markPaletteColorUsed } from '../../../manager/ColorPaletteManager';
import { ReactComponent as ThinIcon } from '../../../assets/icons/ic_action_gpx_width_thin.svg';
import { ReactComponent as MediumIcon } from '../../../assets/icons/ic_action_gpx_width_medium.svg';
import { ReactComponent as BoldIcon } from '../../../assets/icons/ic_action_gpx_width_bold.svg';
import { ReactComponent as CustomIcon } from '../../../assets/icons/ic_action_filter.svg';
import { ReactComponent as ResetIcon } from '../../../assets/icons/ic_action_reset_to_default_dark.svg';
import IconToggleGroup from '../../../frame/components/btns/IconToggleGroup';
import favoriteStyles from '../favorite/wptEditPanel.module.css';
import styles from './trackAppearancePanel.module.css';

const COLOR_PREVIEW_SIZE = 36;
const CUSTOM_WIDTH = 'custom';

const WIDTH_MODES = [
    { value: TRACK_WIDTH_THIN, Icon: ThinIcon, label: 'web:track_width_thin', id: 'se-track-appearance-width-thin' },
    {
        value: TRACK_WIDTH_MEDIUM,
        Icon: MediumIcon,
        label: 'web:track_width_medium',
        id: 'se-track-appearance-width-medium',
    },
    { value: TRACK_WIDTH_BOLD, Icon: BoldIcon, label: 'web:track_width_bold', id: 'se-track-appearance-width-bold' },
    { value: CUSTOM_WIDTH, Icon: CustomIcon, label: 'web:track_width_custom', id: 'se-track-appearance-width-custom' },
];

export default function TrackAppearancePanel() {
    const ctx = useContext(AppContext);
    const { isProAccount } = useContext(LoginContext);

    const { t } = useTranslation();

    const { trackName } = ctx.appearanceEditor;
    const [savedAppearance, setSavedAppearance] = useState(() => getCloudTrackAppearance(ctx, trackName));
    const [draft, setDraft] = useState(savedAppearance);
    const [customWidth, setCustomWidth] = useState(() =>
        isCustomTrackWidth(savedAppearance.width) ? Number(savedAppearance.width) : TRACK_WIDTH_CUSTOM_MIN
    );
    const [openColors, setOpenColors] = useState(false);
    const [saving, setSaving] = useState(false);

    const changes = getChanges(draft, savedAppearance);
    const changed = Object.keys(changes).length > 0;
    const trackInfo = getAppearanceTrack(ctx, trackName)?.info;

    useExitGuard({ hasChanges: changed && !saving, close });

    useEffect(() => {
        setTrackAppearancePreview(ctx, trackName, changed ? draft : null);
    }, [draft]);

    useEffect(
        () => () => {
            setTrackAppearancePreview(ctx, trackName, null);
            close();
        },
        []
    );

    useEffect(() => {
        const latest = getCloudTrackAppearance(ctx, trackName);
        if (isSameAppearance(latest, savedAppearance)) return;
        applyDraft({ ...latest, ...changes });
        setSavedAppearance(latest);
    }, [trackInfo]);

    const effectiveDraft = getEffectiveTrackAppearance(draft);
    const customWidthMode = isCustomTrackWidth(draft.width);
    const widthMode = customWidthMode ? CUSTOM_WIDTH : effectiveDraft.width;
    const widthLabel = customWidthMode
        ? `${t('web:track_width_custom')}, ${customWidth}`
        : t(WIDTH_MODES.find((mode) => mode.value === widthMode)?.label);

    function close() {
        ctx.setAppearanceEditor((editor) => (editor === ctx.appearanceEditor ? { trackName: null } : editor));
    }

    function setValue(key, value) {
        setDraft((prev) => (prev[key] === value ? prev : { ...prev, [key]: value }));
    }

    function selectWidthMode(mode) {
        setValue('width', mode === CUSTOM_WIDTH ? String(customWidth) : mode);
    }

    function changeCustomWidth(value) {
        setCustomWidth(value);
        setValue('width', String(value));
    }

    function applyDraft(appearance) {
        setDraft(appearance);
        if (isCustomTrackWidth(appearance.width)) {
            setCustomWidth(Number(appearance.width));
        }
    }

    function resetToDefault() {
        applyDraft(getGpxTrackAppearance(getAppearanceTrack(ctx, trackName)));
    }

    async function apply() {
        if (!changed) {
            close();
            return;
        }
        setSaving(true);
        const saved = await saveTrackAppearance(ctx, trackName, changes);
        setSaving(false);
        if (saved) {
            if (changes.color) {
                markPaletteColorUsed(ctx, isProAccount(), draft.color).then();
            }
            close();
        }
    }

    return (
        <>
            {openColors && (
                <ColorSelectionPanel
                    selectedColor={draft.color}
                    setSelectedColor={(value) => setValue('color', value)}
                    onClose={() => setOpenColors(false)}
                    colorRequired={false}
                />
            )}
            <Box className={favoriteStyles.panel}>
                {saving && <OverlayLinearProgress />}
                <HeaderWithUnderline
                    title={t('shared_string_appearance')}
                    onClose={() => guardExit(ctx, close)}
                    showBackButton
                    appBarProps={{ id: 'se-back-track-appearance' }}
                    rightContent={
                        <Box className={favoriteStyles.saveAction}>
                            <PrimaryBtn
                                id="se-track-appearance-apply"
                                text={t('shared_string_apply')}
                                disabled={saving}
                                action={apply}
                            />
                        </Box>
                    }
                />
                <Box className={clsx(favoriteStyles.content, saving && styles.saving)}>
                    <SimpleItemWithSwitch
                        id="se-track-appearance-arrows"
                        text={t('web:track_direction_arrows')}
                        checked={effectiveDraft.showArrows}
                        onChange={() => setValue('showArrows', !effectiveDraft.showArrows)}
                    />
                    <DividerWithMargin margin="16px" />
                    <SimpleItemWithSwitch
                        id="se-track-appearance-start-finish"
                        text={t('web:track_start_finish_icons')}
                        checked={effectiveDraft.showStartFinish}
                        onChange={() => setValue('showStartFinish', !effectiveDraft.showStartFinish)}
                    />
                    <ThickDivider mt={0} mb={0} />
                    <SimpleItemWithRightIcon
                        id="se-track-appearance-color"
                        name={t('web:wpt_appearance_color_label')}
                        onClick={() => setOpenColors(!openColors)}
                        rightIcon={
                            <Box
                                sx={{ width: COLOR_PREVIEW_SIZE, height: COLOR_PREVIEW_SIZE }}
                                dangerouslySetInnerHTML={{
                                    __html: getShapeSvg(
                                        BACKGROUND_WPT_SHAPE_CIRCLE,
                                        draft.color ?? ctx.trackRouter.getColor({ profile: PROFILE_LINE }),
                                        COLOR_PREVIEW_SIZE
                                    ),
                                }}
                            />
                        }
                    />
                    <ThickDivider mt={0} mb={0} />
                    <Box className={styles.width}>
                        <Box className={styles.widthHeader}>
                            <Typography className={styles.widthTitle}>{t('shared_string_width')}</Typography>
                            <Typography id="se-track-appearance-width-value" className={styles.widthValue}>
                                {widthLabel}
                            </Typography>
                        </Box>
                        <IconToggleGroup
                            className={styles.widthModes}
                            itemClassName={styles.widthMode}
                            options={WIDTH_MODES.map((mode) => ({ ...mode, tooltip: t(mode.label) }))}
                            value={widthMode}
                            onChange={selectWidthMode}
                        />
                        {customWidthMode && (
                            <Box className={styles.customWidth}>
                                <Slider
                                    id="se-track-appearance-width-slider"
                                    value={customWidth}
                                    min={TRACK_WIDTH_CUSTOM_MIN}
                                    max={TRACK_WIDTH_CUSTOM_MAX}
                                    step={1}
                                    onChange={(e, value) => changeCustomWidth(value)}
                                />
                                <Box className={styles.sliderBounds}>
                                    <Typography className={styles.widthValue}>{TRACK_WIDTH_CUSTOM_MIN}</Typography>
                                    <Typography className={styles.widthValue}>{TRACK_WIDTH_CUSTOM_MAX}</Typography>
                                </Box>
                            </Box>
                        )}
                    </Box>
                    <ThickDivider mt={0} mb={0} />
                    <DefaultItem
                        id="se-track-appearance-reset"
                        icon={<ResetIcon className={styles.resetIcon} />}
                        name={t('reset_to_default')}
                        onClick={resetToDefault}
                    />
                    <ColorBlock color={'#f0f0f0'} />
                </Box>
            </Box>
        </>
    );
}

function getChanges(draft, savedAppearance) {
    const effectiveDraft = getEffectiveTrackAppearance(draft);
    const effectiveSaved = getEffectiveTrackAppearance(savedAppearance);

    return Object.fromEntries(
        Object.keys(draft)
            .filter((field) => !isSameValue(field, effectiveDraft[field], effectiveSaved[field]))
            .map((field) => [field, draft[field]])
    );
}

function isSameAppearance(a, b) {
    return Object.keys(getChanges(a, b)).length === 0;
}

function isSameValue(field, a, b) {
    return field === 'color' && a && b ? isSameColor(a, b) : a === b;
}
