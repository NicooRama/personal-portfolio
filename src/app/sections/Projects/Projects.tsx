import React from 'react';

import styles from './Projects.module.css';
import {SectionTitle} from "@/app/components/SectionTitle/SectionTitle";
import {projects} from "@/app/core/project/projects";
import {ProjectCard} from "@/app/core/project/components/ProjectCard/ProjectCard";
import {Text} from "@/shared/components/Text/Text";
import colors from "@/css/colors.module.css";
import {profile} from "@/app/core/profile/profile";
import {CardsContainer} from "@/app/components/CardsContainer/CardsContainer";

export interface ProjectsProps {
    "data-testid"?: string;
}

const projectsToShow = projects.filter(p => p.show);

export const Projects = ({...props}:ProjectsProps) => {
    return (<section data-testid={"projects"}
        className={styles.container}
                     id={'projects'}
        {...props}>
        <SectionTitle>My Personal Projects</SectionTitle>
        <CardsContainer>
            {
                projectsToShow.map(p => <ProjectCard project={p} key={p.id} />)
            }
        </CardsContainer>
        <Text align={'center'}
              as={'p'}
              size={'md'}
              className={colors.foregroundPrimaryDarkest}
        >
            Check out my other projects in my <a className={styles.link} href={profile.repository}>repository</a>!
        </Text>
    </section>)
};
