import React from 'react';

import styles from './BurgerButton.module.css';

export interface BurgerButtonProps {
    onClick: () => void;
    isOpen: boolean;
    "data-testid"?: string;
}

export const BurgerButton = ({onClick, isOpen}: BurgerButtonProps) => {
    return (<div className={styles.container} onClick={onClick}>
        <div className={`${styles.line} ${isOpen ? styles.firstLineOpen : ''}`}/>
        <div className={`${styles.line} ${isOpen ? styles.middleLineOpen : styles.middleLineClosed}`}/>
        <div className={`${styles.line} ${isOpen ? styles.secondLineOpen : ''}`}/>
    </div>)
};
