import React, { useContext } from 'react';
import { Link } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { activityLabel } from '../../../map/util/activities';
import AppContext from '../../../context/AppContext';
import DefaultItem from '../../../frame/components/items/DefaultItem';
import DividerWithMargin from '../../../frame/components/dividers/DividerWithMargin';
import { ReactComponent as ActivityIcon } from '../../../assets/icons/ic_action_activity.svg';
import { ReactComponent as DescIcon } from '../../../assets/icons/ic_action_info_outlined.svg';
import { ReactComponent as LinkIcon } from '../../../assets/icons/ic_action_link.svg';
import { ReactComponent as TagsIcon } from '../../../assets/icons/ic_group.svg';
import { ReactComponent as CalendarIcon } from '../../../assets/icons/ic_action_date_start.svg';

export default function TravelTrackInfo() {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();

    const file = ctx.selectedGpxFile;
    const activity = file?.activity ? activityLabel(String(file.activity), t) : null;
    const tags = file?.tags?.length ? file.tags.join(', ') : null;
    const date = file?.date ? String(file.date).slice(0, 10) : null;
    // OSM route from the vector map: route_id is O + id of the route relation
    const relationId = file?.osmRoute ? String(file.osmRoute.routeId).replace(/^O/, '') : null;
    const shownId = relationId ?? (file?.id != null ? String(file.id) : null);
    let osmUrl = null;
    if (relationId) {
        osmUrl = /^\d+$/.test(relationId) ? `https://www.openstreetmap.org/relation/${relationId}` : null;
    } else if (file?.id != null && file?.user) {
        osmUrl = `https://www.openstreetmap.org/user/${encodeURIComponent(file.user)}/traces/${file.id}`;
    }

    const rows = [
        file?.description && {
            key: 'description',
            icon: <DescIcon />,
            name: t('shared_string_description'),
            value: file.description,
        },
        activity && { key: 'activity', icon: <ActivityIcon />, name: t('web:shared_string_activity'), value: activity },
        shownId && {
            key: 'osmid',
            icon: <LinkIcon />,
            name: 'OSM ID',
            // render as a link (like WptDetails), or plain id when there is no user for the OSM url
            value: osmUrl ? (
                <Link href={osmUrl} target="_blank" rel="noopener noreferrer">
                    {shownId}
                </Link>
            ) : (
                shownId
            ),
        },
        tags && { key: 'tags', icon: <TagsIcon />, name: t('web:shared_string_tags'), value: tags },
        date && { key: 'date', icon: <CalendarIcon />, name: t('web:date_added'), value: date },
    ].filter(Boolean);

    if (rows.length === 0) {
        return null;
    }

    return (
        <>
            {rows.map((row, i) => (
                <React.Fragment key={row.key}>
                    <DefaultItem icon={row.icon} name={row.name} additionalInfo={row.value} revertText={true} />
                    {i < rows.length - 1 && <DividerWithMargin margin={'64px'} />}
                </React.Fragment>
            ))}
        </>
    );
}
