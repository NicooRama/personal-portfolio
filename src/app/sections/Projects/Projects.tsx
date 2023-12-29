import React from 'react';

import styles from './Projects.module.css';
import {SectionTitle} from "@/app/components/SectionTitle/SectionTitle";
import {projects} from "@/app/core/project/projects";
import {ProjectCard} from "@/app/core/project/components/ProjectCard/ProjectCard";

export interface ProjectsProps {
    "data-testid"?: string;
}

export const Projects = ({...props}:ProjectsProps) => {
    return (<section data-testid={"projects"}
        className={styles.container}
                     id={'projects'}
        {...props}>
        <SectionTitle>My Personal Projects</SectionTitle>
        <div className={styles.cards}>
            {
                projects.map(p => <ProjectCard project={p} key={p.id} />)
            }
        </div>
    </section>)
};
