import { ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import styles from '../trackfavmenu.module.css';
import MenuItemWithLines from '../components/MenuItemWithLines';
import DividerWithMargin from '../../frame/components/dividers/DividerWithMargin';
import { ReactComponent as ShareIcon } from '../../assets/icons/ic_action_folder_share.svg';
import PendingRequestsBadge from './PendingRequestsBadge';

export default function SharedByMeItem({ subtype, size, pendingCount, onOpen }) {
    const { t } = useTranslation();
    const sizeText = t(subtype === 'favorite' ? 'shared_string_favorites' : 'shared_string_tracks').toLowerCase();

    return (
        <>
            <MenuItem id={`se-shared-by-me-${subtype}`} className={styles.group} onClick={onOpen}>
                <ListItemIcon className={styles.icon}>
                    <ShareIcon />
                </ListItemIcon>
                <ListItemText>
                    <MenuItemWithLines name={t('web:shared_by_me')} maxLines={2} />
                    <Typography variant="body2" className={styles.groupInfo} noWrap>
                        {`${size} ${sizeText}`}
                    </Typography>
                </ListItemText>
                <PendingRequestsBadge count={pendingCount} />
            </MenuItem>
            <DividerWithMargin margin={'64px'} />
        </>
    );
}
