import { useContext } from 'react';
import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import AppContext from '../../context/AppContext';
import HeaderWithUnderline from '../../frame/components/header/HeaderWithUnderline';
import VirtualizedList from '../../frame/components/VirtualizedList';
import { HEADER_SIZE } from '../../manager/GlobalManager';
import { useElementHeight } from '../../util/hooks/useElementHeight';
import { useWindowSize } from '../../util/hooks/useWindowSize';
import gStyles from '../gstylesmenu.module.css';

export default function SharedByMeFolder({ rows }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();
    const [, height] = useWindowSize();
    const [listContainerRef, listHeight] = useElementHeight();

    return (
        <Box
            id={'se-shared-by-me-folder'}
            className={gStyles.fixedColumn}
            minWidth={ctx.infoBlockWidth}
            maxWidth={ctx.infoBlockWidth}
            style={{ height: `${height - HEADER_SIZE}px` }}
        >
            <HeaderWithUnderline
                title={t('web:shared_by_me')}
                showBackButton
                onClose={() => ctx.setOpenSharedByMe(null)}
                appBarProps={{ id: 'se-back-shared-by-me' }}
            />
            <Box
                ref={listContainerRef}
                className={gStyles.scrollMainBlock}
                minWidth={ctx.infoBlockWidth}
                maxWidth={ctx.infoBlockWidth}
            >
                <VirtualizedList
                    items={rows}
                    renderItem={(row) => row}
                    getItemKey={(row) => row.key}
                    height={listHeight}
                />
            </Box>
        </Box>
    );
}
