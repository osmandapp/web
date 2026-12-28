import { Tooltip } from '@mui/material';
import { useTranslation } from 'react-i18next';
import styles from './share.module.css';

export default function PendingRequestsBadge({ count }) {
    const { t } = useTranslation();

    if (!count) {
        return null;
    }
    return (
        <Tooltip title={`${t('web:access_type_pending')}: ${count}`} arrow placement="bottom">
            <span className={`se-pending-requests ${styles.pendingRequests}`}>{count}</span>
        </Tooltip>
    );
}
