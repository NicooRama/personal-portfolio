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
        name: 'Experience',
        url: '/#experience',
    },
    {
        name: 'Freelances',
        url: '/#freelances',
    },
    {
        name: 'Projects',
        url: '/#projects',
    },
    {
        name: 'Contact',
        url: '/#contact',
    }
];

export const NavBar = ({...props}: NavBarProps) => {
    return (<>
        <header data-testid={"nav-bar"}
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
        </header>
        <div className={styles.dummy} />
    </>)
};
