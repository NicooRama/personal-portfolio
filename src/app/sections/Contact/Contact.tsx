import React from 'react';

import {SectionTitle} from "@/app/components/SectionTitle/SectionTitle";
import styles from './Contact.module.css';
import {Text} from "@/shared/components/Text/Text";
import colors from "@/css/colors.module.css";
import spacing from "@/css/spacing.module.css";
import {profile} from "@/app/core/profile/profile";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faBitbucket, faLinkedin} from "@fortawesome/free-brands-svg-icons";
import {faFile} from "@fortawesome/free-solid-svg-icons";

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
            If you want my services or make me a full time offer, send me a message on <a className={styles.link}
                                                                                          href={profile.linkedin}>linkedin</a>
        </Text>
        <footer className={styles.footer}>
            <a href={profile.linkedin}>
                <FontAwesomeIcon icon={faLinkedin} size={'1x'} title={'Linkedin'}/>
            </a>
            <a href={profile.repository}>
                <FontAwesomeIcon icon={faBitbucket} size={'1x'} title={'My Repository'}/>
            </a>
            {
                profile.resumeLink && <a href={profile.resumeLink}>
                    <FontAwesomeIcon icon={faFile} size={'1x'} title={'Resume'}/>
                </a>
            }
        </footer>
    </section>)
};
