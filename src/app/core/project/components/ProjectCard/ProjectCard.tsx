'use client'
import React from 'react';

import styles from './ProjectCard.module.css';
import {Project} from "@/app/core/project/project.interface";
import {Card} from "@/shared/components/Card/Card";
import {CardTitle} from "@/app/components/CardTitle/CardTitle";
import {Button} from "@/shared/components/Button/Button";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faLink} from "@fortawesome/free-solid-svg-icons";
import {faBitbucket} from "@fortawesome/free-brands-svg-icons";
import {Skills} from "@/app/core/skills/components/Skills/Skills";
import {Text} from "@/shared/components/Text/Text";
import {LinkButton} from "@/shared/components/LinkButton/LinkButton";

export interface ProjectCardProps {
    project: Project;
    "data-testid"?: string;
}

export const ProjectCard = ({project, ...props}: ProjectCardProps) => {
    return (<Card className={styles.container}
                  {...props}>
        <div className={styles.header}>
            <div className={styles.titleContainer}>
                <CardTitle>{project.name}</CardTitle>
                <div className={styles.buttons}>
                    {
                        project.url && <LinkButton variant={'secondary'} href={project.url}>
                            <FontAwesomeIcon icon={faLink}/>
                            Visit</LinkButton>
                    }
                    {
                        project.repository && <LinkButton variant={'secondary'} href={project.repository}><FontAwesomeIcon icon={faBitbucket}/> View
                            Source</LinkButton>
                    }
                </div>
            </div>
            <Text size={'sm'}>{project.description}</Text>
        </div>
        <Skills skills={project.skills}/>
    </Card>)
};
