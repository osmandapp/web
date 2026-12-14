import React, { useContext, useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import AppContext from '../../../../context/AppContext';
import HeaderWithUnderline from '../../../../frame/components/header/HeaderWithUnderline';
import PrimaryBtn from '../../../../frame/components/btns/PrimaryBtn';
import SimpleText from '../../../../frame/components/other/SimpleText';
import DefaultItem from '../../../../frame/components/items/DefaultItem';
import DividerWithMargin from '../../../../frame/components/dividers/DividerWithMargin';
import { ReactComponent as AddressIcon } from '../../../../assets/icons/ic_action_location_marker_outlined.svg';
import { ReactComponent as CoordinatesIcon } from '../../../../assets/icons/ic_action_coordinates_location.svg';
import { getAddressByLatLon } from '../../wpt/WptDetails';
import { formatCoordinates, getDistance } from '../../../../util/Utils';
import { formatDistance } from '../../common/DistanceInfo';
import { ESC_IGNORE_TARGETS } from '../../../../util/hooks/menu/useCloseMenuByEsc';
import styles from '../wptEditPanel.module.css';

// the address is asked only when the map has rested this long, not on every pan
const ADDRESS_DELAY_MS = 1000;

// Change location in place of Edit favorite: Apply puts the point under the pin into the form, Back leaves it as it was
export default function ChangeLocationPanel({ savedLatLon, onApply, onCancel }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();

    const [address, setAddress] = useState(null);
    const [searching, setSearching] = useState(false);
    const [waiting, setWaiting] = useState(false);

    const center = ctx.changeLocation?.center ?? ctx.changeLocation?.start ?? null;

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
        if (!center) return;
        // the delayed lookup may not have run yet: the saved address must describe the new place
        let found = waiting || searching ? null : address;
        if (!found) {
            found = await getAddressByLatLon(center.lat, center.lng).catch(() => null);
        }
        onApply(center, found || null);
    }

    useEffect(() => {
        const onKey = (e) => {
            if (e.defaultPrevented || e.target.closest?.(ESC_IGNORE_TARGETS)) {
                return;
            }
            if (e.key === 'Escape') onCancel();
            else if (e.key === 'Enter') apply();
        };
        window.addEventListener('keydown', onKey);

        return () => window.removeEventListener('keydown', onKey);
    }, [center, address, searching, waiting]);

    const distance = center && savedLatLon ? getDistance(savedLatLon.lat, savedLatLon.lon, center.lat, center.lng) : 0;

    return (
        <Box className={styles.panel}>
            <HeaderWithUnderline
                title={t('web:change_location')}
                onClose={onCancel}
                showBackButton
                appBarProps={{ id: 'se-back-change-location-panel' }}
                rightContent={
                    <Box className={styles.saveAction}>
                        <PrimaryBtn
                            id="se-change-location-apply"
                            text={t('shared_string_apply')}
                            disabled={!center}
                            action={apply}
                        />
                    </Box>
                }
            />
            <Box className={styles.content} id="se-change-location-panel">
                <SimpleText text={t('web:change_location_hint')} />
                <DefaultItem
                    id="se-change-location-address"
                    icon={<AddressIcon />}
                    name={t('web:fav_address')}
                    additionalInfo={waiting ? '…' : searching ? t('web:fav_address_searching') : (address ?? '—')}
                    revertText={true}
                />
                <DividerWithMargin margin={'64px'} />
                <DefaultItem
                    id="se-change-location-coords"
                    icon={<CoordinatesIcon />}
                    name={t('coordinates')}
                    additionalInfo={center ? formatCoordinates(center.lat, center.lng) : '—'}
                    rightText={distance >= 1 ? formatDistance(distance, ctx, t) : null}
                    revertText={true}
                />
            </Box>
        </Box>
    );
}
