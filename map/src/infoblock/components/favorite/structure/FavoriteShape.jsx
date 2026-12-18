import React from 'react';
import { ListItemText, MenuItem } from '@mui/material';
import { useTranslation } from 'react-i18next';
import {
    BACKGROUND_WPT_SHAPE_CIRCLE,
    BACKGROUND_WPT_SHAPE_OCTAGON,
    BACKGROUND_WPT_SHAPE_SQUARE,
} from '../../../../map/markers/MarkerOptions';
import { ReactComponent as CircleIcon } from '../../../../assets/icons/ic_action_bg_shape_circle.svg';
import { ReactComponent as SquareIcon } from '../../../../assets/icons/ic_action_bg_shape_square.svg';
import { ReactComponent as OctagonIcon } from '../../../../assets/icons/ic_action_bg_shape_octagon.svg';
import MenuItemWithLines from '../../../../menu/components/MenuItemWithLines';
import IconToggleGroup from '../../../../frame/components/btns/IconToggleGroup';
import styles from '../wptEditPanel.module.css';

const SHAPES = [
    {
        value: BACKGROUND_WPT_SHAPE_CIRCLE,
        Icon: CircleIcon,
        id: 'se-favorite-shape-0',
    },
    {
        value: BACKGROUND_WPT_SHAPE_OCTAGON,
        Icon: OctagonIcon,
        id: 'se-favorite-shape-1',
    },
    {
        value: BACKGROUND_WPT_SHAPE_SQUARE,
        Icon: SquareIcon,
        id: 'se-favorite-shape-2',
    },
];

export default function FavoriteShape({ favoriteShape, setFavoriteShape }) {
    const { t } = useTranslation();

    return (
        <MenuItem disableRipple className={styles.shapeRow}>
            <ListItemText className={styles.shapeRowText}>
                <MenuItemWithLines name={t('web:wpt_appearance_shape_label')} maxLines={1} />
            </ListItemText>
            <IconToggleGroup
                className={styles.shapeToggle}
                options={SHAPES}
                value={favoriteShape}
                onChange={setFavoriteShape}
            />
        </MenuItem>
    );
}
