import React from 'react';

import styles from './NavBar.module.css';

export interface NavBarProps {
    "data-testid"?: string;
}

const sections = [
    {
        name: 'About me',
        url: '/#about-me',
    },
    {
        name: 'Working Experience',
        url: '/#experience',
    },
    {
        name: 'Freelances',
        url: '/#freelances',
    },
    {
        name: 'My Projects',
        url: '/#projects',
    },
    {
        name: 'Contact',
        url: '/#contact',
    }
];

export const NavBar = ({...props}: NavBarProps) => {
    return (<>
        <div data-testid={"nav-bar"}
             className={styles.container}
             {...props}>
            <div className={styles.links}>
                {
                    sections.map((section) => (
                        <a className={styles.link}
                           href={section.url}
                           key={section.name}>
                            <div>
                                {section.name}
                            </div>
                        </a>
                    ))
                }
            </div>
        </div>
        <div className={styles.dummy} />
    </>)
};
