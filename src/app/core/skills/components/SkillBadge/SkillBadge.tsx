import React from 'react';

import styles from './SkillBadge.module.css';
import {Skill} from "@/app/core/skills/skill.interface";
import {Text} from "@/shared/components/Text/Text";
import {Card} from "@/shared/components/Card/Card";

export interface SkillBadgeProps {
    skill: Skill;
    "data-testid"?: string;
}

export const SkillBadge = ({skill, ...props}:SkillBadgeProps) => {
    return (<Card data-testid={"skill-badge"}
        className={`${styles.skillBadgeContainer}`}
        {...props}>
        <Text size={'xs'}>{skill.name}</Text>
    </Card>)
};
