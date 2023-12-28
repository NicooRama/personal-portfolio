import {jobs} from "@/app/core/jobs/jobs";
import {educations} from "@/app/core/education/educations";

export const rangeDateToString = (startDate: Date, endDate?: Date) => {
    const start = startDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    const end = endDate ? endDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'Present'
    return `${start} - ${end}`
}

export const startDateToString = (startDate: Date) => {
    const start = startDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    return start;
}

export const createTimeline = () => {
    const fullTimeJobs = jobs.filter(job => job.type !== 'freelance');
    const oneTwoThreeSeguroIndex = fullTimeJobs.findIndex(job => job.id === '123segurodev');

    const education = educations[0];

    const educationStart = {
        ...education,
        id: `${education}-start`,
        description: 'Beginning of degree in information systems engineering',
        startDate: educations[0].startDate,
        elementType: 'education',
    };

    const educationEnd = {
        ...education,
        id: `${education}-end`,
        description: 'Graduate degree achieved',
        startDate: educations[0].endDate as Date,
        elementType: 'education',
    };

    return [
        ...fullTimeJobs.slice(0, oneTwoThreeSeguroIndex).map(j => ({...j, elementType: 'job'})),
        educationEnd,
        ...fullTimeJobs.slice(oneTwoThreeSeguroIndex).map(j => ({...j, elementType: 'job'})),
        educationStart,
    ]

}
