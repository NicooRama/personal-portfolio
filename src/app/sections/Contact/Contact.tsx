import React from 'react';

import {SectionTitle} from "@/app/components/SectionTitle/SectionTitle";
import styles from './Contact.module.css';
import {Text} from "@/shared/components/Text/Text";
import colors from "@/css/colors.module.css";
import spacing from "@/css/spacing.module.css";
import {profile} from "@/app/core/profile/profile";

export interface ContactProps {
    "data-testid"?: string;
}

export const Contact = ({...props}: ContactProps) => {
    return (<section data-testid={"contact"}
                     className={styles.container}
                     id={'contact'}
                     {...props}>
        <SectionTitle>Contact me</SectionTitle>
        <Text align={'center'}
              as={'p'}
              size={'md'}
              className={colors.foregroundPrimaryDarkest}
        >
            If you want my services, send me a message on <a className={styles.link}
                                                             href={profile.linkedin}>linkedin</a>
        </Text>
    </section>)
};
