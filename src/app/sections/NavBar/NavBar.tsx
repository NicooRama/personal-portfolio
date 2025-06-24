'use client';
import React, {useState} from 'react';

import styles from './NavBar.module.css';

import {BurgerButton} from "@/app/sections/NavBar/BurgerButton/BurgerButton";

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
    // {
    //     name: 'Projects',
    //     url: '/#projects',
    // },
    {
        name: 'Contact',
        url: '/#contact',
    }
];

export const NavBar = ({...props}: NavBarProps) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (<>
        <header data-testid={"nav-bar"}
             className={styles.container}
             {...props}>
            <div className={`${styles.links} ${isMenuOpen ? styles.menuOpen : styles.menuClosed}`}>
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
            <BurgerButton onClick={toggleMenu} isOpen={isMenuOpen}/>
        </header>
        <div className={styles.dummy} />
    </>)
};
