import React, { useState } from 'react';
import { Collapse } from '@mui/material';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SelectItemWithoutOptions from '../../frame/components/items/SelectItemWithoutOptions';
import styles from './configuremap.module.css';

const EXPANDED_KEY_PREFIX = 'configureMapExpanded_';

// category of Configure map that collapses, as in Android (COLLAPSED_CONFIGURE_MAP_CATEGORIES),
// the state is kept between visits
export default function ConfigureMapCategory({ id, title, value = null, defaultExpanded = true, children }) {
    const [expanded, setExpanded] = useState(() => {
        const saved = localStorage.getItem(EXPANDED_KEY_PREFIX + id);
        return saved === null ? defaultExpanded : saved === 'true';
    });

    function toggleExpanded() {
        localStorage.setItem(EXPANDED_KEY_PREFIX + id, String(!expanded));
        setExpanded(!expanded);
    }

    const iconSx = { color: 'var(--text-secondary)' };

    return (
        <>
            <SelectItemWithoutOptions
                id={`se-configure-map-category-${id}`}
                title={title}
                value={value}
                onClick={toggleExpanded}
                endIcon={expanded ? <ExpandLessIcon sx={iconSx} /> : <ExpandMoreIcon sx={iconSx} />}
            />
            <Collapse in={expanded} className={styles.categoryCollapse}>
                {children}
            </Collapse>
        </>
    );
}
