import React from 'react';

import styles from './CardsContainer.module.css';

export interface CardsContainerProps {
    children: React.ReactNode;
    "data-testid"?: string;
}

export const CardsContainer = ({children, ...props}:CardsContainerProps) => {
    return (<div data-testid={"cards-container"}
        className={styles.container}
        {...props}>
        {children}
    </div>)
};
