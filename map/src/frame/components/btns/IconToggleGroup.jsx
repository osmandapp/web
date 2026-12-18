import React from 'react';
import { Box, Tooltip } from '@mui/material';
import clsx from 'clsx';
import styles from './buttons.module.css';

export default function IconToggleGroup({ options, value, onChange, className, itemClassName }) {
    return (
        <Box className={clsx(styles.toggleGroup, className)}>
            {options.map(({ value: optionValue, Icon, id, tooltip }) => {
                const isSelected = value === optionValue;
                const button = (
                    <Box
                        key={optionValue}
                        id={id}
                        className={clsx(styles.toggleBtn, itemClassName, isSelected && styles.toggleBtnSelected)}
                        onClick={() => onChange(optionValue)}
                    >
                        <Icon className={clsx(styles.toggleIcon, isSelected && styles.toggleIconSelected)} />
                    </Box>
                );

                return tooltip ? (
                    <Tooltip key={optionValue} title={tooltip} arrow>
                        {button}
                    </Tooltip>
                ) : (
                    button
                );
            })}
        </Box>
    );
}
