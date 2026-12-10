import React, { useContext, useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import L from 'leaflet';
import AppContext from '../../../../context/AppContext';
import HeaderWithUnderline from '../../../../frame/components/header/HeaderWithUnderline';
import PrimaryBtn from '../../../../frame/components/btns/PrimaryBtn';
import { getAddressByLatLon } from '../../wpt/WptDetails';
import styles from '../wptEditPanel.module.css';

// the address is asked only when the map has rested this long, not on every pan
const ADDRESS_DELAY_MS = 1000;

const formatDistance = (m) => (m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(2)} km`);

/**
 * Change location, shown in place of Edit favorite: the point stays in the centre of the map
 * (ChangeLocationLayer), the user moves the map; Apply saves the favorite there and leaves Edit,
 * Back returns to the edit form.
 */
export default function ChangeLocationPanel({ savedLatLon, process = false, onApply, onCancel, title = null }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();

    const [address, setAddress] = useState(null);
    const [searching, setSearching] = useState(false);

    const center = ctx.changeLocation?.center ?? ctx.changeLocation?.start ?? null;
    const [waiting, setWaiting] = useState(false);

    useEffect(() => {
        setAddress(null);
        setSearching(false);
        if (!center) return;
        setWaiting(true);
        let cancelled = false;
        const timer = setTimeout(() => {
            setWaiting(false);
            setSearching(true);
            getAddressByLatLon(center.lat, center.lng)
                .then((a) => !cancelled && setAddress(a || null))
                .catch(() => !cancelled && setAddress(null))
                .finally(() => !cancelled && setSearching(false));
        }, ADDRESS_DELAY_MS);
        return () => {
            cancelled = true;
            clearTimeout(timer);
            setWaiting(false);
        };
    }, [center?.lat, center?.lng]);

    async function apply() {
        if (!center || process) return;
        // the delayed lookup may not have run yet: the saved address must describe the new place
        let found = waiting || searching ? null : address;
        if (!found) {
            found = await getAddressByLatLon(center.lat, center.lng).catch(() => null);
        }
        onApply(center, found || null);
    }

    useEffect(() => {
        const onKey = (e) => {
            const tag = e.target?.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return;
            if (e.key === 'Escape') onCancel();
            else if (e.key === 'Enter') apply();
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [center, address, searching, waiting, process]);

    const distance =
        center && savedLatLon ? L.latLng(savedLatLon.lat, savedLatLon.lon).distanceTo(L.latLng(center)) : 0;

    return (
        <Box className={styles.panel}>
            <HeaderWithUnderline
                title={title ?? t('web:change_location')}
                onClose={onCancel}
                showBackButton
                appBarProps={{ id: 'se-back-change-location-panel' }}
                rightContent={
                    <Box className={styles.saveAction}>
                        <PrimaryBtn
                            id="se-change-location-apply"
                            text={t('shared_string_apply')}
                            disabled={!center || process}
                            action={apply}
                        />
                    </Box>
                }
            />
            <Box sx={{ p: 2 }} id="se-change-location-panel">
                <Typography sx={{ fontSize: 15, color: 'var(--text-secondary)', mb: 2 }}>
                    {t('web:change_location_hint')}
                </Typography>
                <Typography sx={{ fontSize: 13, color: 'var(--text-secondary)' }}>{t('web:fav_address')}</Typography>
                <Typography id="se-change-location-address" sx={{ fontSize: 16, mb: 1.5, minHeight: 24 }}>
                    {waiting ? '…' : searching ? t('web:fav_address_searching') : (address ?? '—')}
                </Typography>
                <Typography sx={{ fontSize: 13, color: 'var(--text-secondary)' }}>{t('coordinates')}</Typography>
                <Typography id="se-change-location-coords" sx={{ fontSize: 16 }}>
                    {center ? `${center.lat.toFixed(6)}, ${center.lng.toFixed(6)}` : '—'}
                </Typography>
                {distance >= 1 && (
                    <Typography sx={{ fontSize: 13, color: 'var(--text-secondary)', mt: 1.5 }}>
                        {t('web:change_location_moved', { distance: formatDistance(distance) })}
                    </Typography>
                )}
            </Box>
        </Box>
    );
}
