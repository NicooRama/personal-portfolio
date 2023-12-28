import {Skill} from "@/app/core/skills/skill.interface";
import {Project} from "@/app/core/project/project.interface";

export interface Job {
    id: string;
    position: string;
    company: {
        name: string;
        logo?: string;
        url?: string;
    };
    description: string;
    type: 'full-time' | 'part-time' | 'contract' | 'freelance';
    startDate: Date;
    endDate?: Date; //undefined means "present" (actual job)
    projects: Project[];
    skills: string[]; // maybe can be calculated from the projects
}
