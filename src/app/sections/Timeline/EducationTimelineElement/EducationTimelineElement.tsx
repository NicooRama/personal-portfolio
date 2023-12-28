import React from 'react';

import styles from './EducationTimelineElement.module.css';
import timelineStyles from "@/app/sections/Timeline/Timeline.module.css";
import {TimelineElementHeader} from "@/app/sections/Timeline/TimelineElementHeader/TimelineElementHeader";

export interface EducationTimelineElementProps {
    education: any;
    "data-testid"?: string;
}

export const EducationTimelineElement = ({education, ...props}:EducationTimelineElementProps) => {
    return (<div data-testid={"education-timeline-element"}
                 className={timelineStyles.timelineElementContainer}
        {...props}>
        <TimelineElementHeader
            logo={education.institution.logo as string}
            title={education.description}
            description={education.institution.name}
        />
    </div>)
};
