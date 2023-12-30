import {Skill} from "@/app/core/skills/skill.interface";

export interface Project {
    id: string;
    name: string;
    description: string;
    skills: string[];
    url?: string;
    repository?: string;
    show?: boolean;
}
