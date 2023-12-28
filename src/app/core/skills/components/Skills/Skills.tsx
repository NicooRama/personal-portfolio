import React from 'react';

import styles from './Skills.module.css';
import {skills as skillsMap} from "@/app/core/skills/skills";
import {SkillBadge} from "@/app/core/skills/components/SkillBadge/SkillBadge";
import {RestSkillsBadge} from "@/app/core/skills/components/SkillBadge/RestSkillsBadge/RestSkillsBadge";
import {Skill} from "@/app/core/skills/skill.interface";

export interface SkillsProps {
    skills: string[];
    "data-testid"?: string;
}

export const Skills = ({skills, ...props}: SkillsProps) => {
    const quantityToShow = 3;
    const showedSkills = skills.slice(0, quantityToShow).map((skillKey) => skillsMap.get(skillKey) as Skill);
    const restSkills = skills.slice(quantityToShow).map((skillKey) => skillsMap.get(skillKey) as Skill);

    return (<div data-testid={"skills"}
                 className={styles.container}
                 {...props}>
        {
            showedSkills.map((skill) => {
                return (
                    <SkillBadge skill={skill} key={skill.id} />
                )
            })
        }
        {
            restSkills.length > 0 && <RestSkillsBadge skills={restSkills}/>
        }
    </div>)
};
