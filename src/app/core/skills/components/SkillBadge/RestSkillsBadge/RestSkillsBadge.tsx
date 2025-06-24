'use client'
import React from 'react';

import { Tooltip } from 'react-tooltip'
import styles from './RestSkillsBadge.module.css';
import skillBadgeStyles from '../SkillBadge.module.css';
import {Skill} from "@/app/core/skills/skill.interface";
import {Text} from "@/shared/components/Text/Text";
import {Card} from "@/shared/components/Card/Card";

export interface RestSkillsBadgeProps {
    skills: Skill[];
    "data-testid"?: string;
}

export const RestSkillsBadge = ({skills, ...props}:RestSkillsBadgeProps) => {
    const id = skills.map(s => s.name).join('').replace(/\./g, '');
    
    return (<>
            <Card data-testid={"skill-badge"}
                  className={`${skillBadgeStyles.skillBadgeContainer} ${styles.container}`}
                  id={id}
                  {...props}>
                <Text size={'xs'}>+{skills.length}</Text>
            </Card>
            <Tooltip anchorSelect={`#${id}`}>
                <div className={styles.tooltipContent}>
                    {skills.map((skill) => (
                        <Text key={skill.id} size={'xs'}>{skill.name}</Text>
                    ))}
                </div>
            </Tooltip>
        </>
        )
};
