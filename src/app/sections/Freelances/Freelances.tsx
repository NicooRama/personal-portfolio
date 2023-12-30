import React from 'react';

import styles from './Freelances.module.css';
import {SectionTitle} from "@/app/components/SectionTitle/SectionTitle";
import {jobs} from "@/app/core/jobs/jobs";
import {Card} from "@/shared/components/Card/Card";
import {JobTimelineElement} from "@/app/sections/Timeline/JobTimelineElement/JobTimelineElement";
import {CardsContainer} from "@/app/components/CardsContainer/CardsContainer";

export interface FreelancesProps {
    "data-testid"?: string;
}

const freelances = jobs.filter(j => j.type === 'freelance');

export const Freelances = ({...props}: FreelancesProps) => {
    return (<section data-testid={"freelances"}
                 className={styles.container}
                 id={'freelances'}
                 {...props}>
        <SectionTitle>Freelances</SectionTitle>
        <CardsContainer>
            {freelances.map((job) => (
                <Card key={job.id}>
                    <JobTimelineElement job={job}/>
                </Card>
            ))}
        </CardsContainer>
    </section>)
};
