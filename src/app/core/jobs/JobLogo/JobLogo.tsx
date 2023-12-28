import Image from "next/image";
import {Job} from "@/app/core/jobs/job.interface";

export interface JobLogoProps {
    job: Job;
    "data-testid"?: string;
    [props: string]: any;
}

export const JobLogo = ({job, ...props}:JobLogoProps) => {
    return (
        <Image src={job.company.logo as string} alt={job.company.name} width={50} height={50} {...props}/>
    )
};
