import React from 'react';

import {Job} from "@/app/core/jobs/job.interface";
import {Skills} from "@/app/core/skills/components/Skills/Skills";
import {TimelineElementHeader} from "@/app/sections/Timeline/TimelineElementHeader/TimelineElementHeader";
import timelineStyles from '@/app/sections/Timeline/Timeline.module.css';

export interface JobTimelineElementProps {
    job: Job;
    "data-testid"?: string;
}

export const JobTimelineElement = ({job, ...props}: JobTimelineElementProps) => {
    return (
        <div className={timelineStyles.timelineElementContainer}>
            <TimelineElementHeader
                logo={job.company.logo as string}
                title={job.company.name}
                description={job.position}
                />
            <Skills skills={job.skills}/>
        </div>)
};
