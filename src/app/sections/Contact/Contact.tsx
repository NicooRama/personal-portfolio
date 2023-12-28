import React from 'react';

import {SectionTitle} from "@/app/components/SectionTitle/SectionTitle";
import styles from './Contact.module.css';

export interface ContactProps {
    "data-testid"?: string;
}

export const Contact = ({...props}:ContactProps) => {
    return (<div data-testid={"contact"}
        className={styles.container}
        {...props}>
            <SectionTitle>Contact</SectionTitle>
    </div>)
};
