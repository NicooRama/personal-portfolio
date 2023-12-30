'use client'

import React from 'react';

import styles from './Timeline.module.css';
// @ts-ignore
import {VerticalTimeline, VerticalTimelineElement} from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faBriefcase, faUniversity} from "@fortawesome/free-solid-svg-icons";
import {createTimeline, startDateToString} from "@/app/sections/Timeline/timeline.utils";
import {JobTimelineElement} from "@/app/sections/Timeline/JobTimelineElement/JobTimelineElement";
import {EducationTimelineElement} from "@/app/sections/Timeline/EducationTimelineElement/EducationTimelineElement";
import {SectionTitle} from "@/app/components/SectionTitle/SectionTitle";

export interface TimelineProps {
    "data-testid"?: string;
}

const baseColor = 'white';
const textColor = 'black';

const timeline = createTimeline();

const timelineItemMap = new Map<string, any>([
    ['job', {
        icon: <FontAwesomeIcon icon={faBriefcase}/>,
        iconStyle: {background: baseColor, color: '#162b67'},
        component: ({item, ...props}: any) => <JobTimelineElement job={item} {...props}/>
    }],
    ['education', {
        icon: <FontAwesomeIcon icon={faUniversity}/>,
        iconStyle: {background: baseColor, color: '#5572c2'},
        component: ({item, ...props}: any) => <EducationTimelineElement education={item} {...props}/>
    }]
])

export const Timeline = () => {
    return (
        <section className={styles.container} id={'experience'}>
           <SectionTitle>Professional Experience</SectionTitle>
            <VerticalTimeline animate={true} lineColor={'white'} className={styles.timeline}>
                {
                    timeline.map((timelineItem, index) => {
                        const {icon, iconStyle, component: Component = () => <div></div>} = timelineItemMap.get(timelineItem.elementType);

                        return (
                            <VerticalTimelineElement
                                className="vertical-timeline-element--work"
                                contentStyle={{background: baseColor, color: textColor}}
                                contentArrowStyle={{borderRight: `7px solid ${baseColor}`}}
                                date={startDateToString(timelineItem.startDate)}
                                dateClassName={styles.date}
                                iconStyle={iconStyle}
                                icon={icon}
                                visible={true}
                                key={timelineItem.id}
                            >
                                <Component item={timelineItem}/>
                            </VerticalTimelineElement>
                        )
                    })
                }
            </VerticalTimeline>
        </section>
    )
};
