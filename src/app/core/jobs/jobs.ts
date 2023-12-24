import {Job} from "@/app/core/jobs/job.interface";

export const jobs: Job[] = [
    {
        id: 'pro',
        position: 'Sr Front-end Developer',
        company: 'PRO Internacional',
        description: 'Developer of the company\'s main front-ends.' +
            ' Promote good development and process practices within the company, such as unit tests, component libraries, code quality, pipeline structure, etc. ' +
            'becoming a reference within it.',
        type: 'contract',
        startDate: new Date('2023-04-01'),
        endDate: undefined,
        projects: [],
        skills: ['react','js', 'typescript', 'html','css'],
    },
    {
        id:'pedidosya',
        position: 'Sr Front-end Developer',
        company: 'PedidosYa',
        description: 'Development of the company\'s main webview application. Technical frontend lead. Advocate fortechnical qualityand robust software. Co-interviewerin hiring process.Coordination and execution of deployments to production.Participation in cross-company technicalmeetings.',
        type: 'full-time',
        startDate: new Date('2021-11-01'),
        endDate: new Date('2023-04-01'),
        projects: [],
        skills: ['react','js', 'typescript', 'html','css'],
    },
    {
        id: '123segurolead',
        position: 'Team Leader',
        company: '123Seguro',
        description: 'Participation in architecture meetings alongside other leaders of the area. Performance evaluations. Priority setting. Planning and management of team tasks. Coordination and execution of deployments to production.',
        type: 'full-time',
        startDate: new Date('2021-11-01'),
        endDate: new Date('2021-04-01'),
        projects: [],
        skills: ['react','react-native', 'node', 'mongo', 'js', 'typescript', 'html','css', 'docker'],
    },
    {
        id: '123seguro',
        position: 'Full-stack Developer',
        company: '123Seguro',
        description: 'Development of web applications, in front-end, and back-end, using mainly React and Node. Design and development of core APIs of the company as technical referrer.',
        type: 'full-time',
        startDate: new Date('2018-12-01'),
        endDate: new Date('2021-04-01'),
        projects: [],
        skills: ['react','react-native', 'node', 'mongo', 'js', 'typescript', 'html','css', 'docker'],
    },
    {
        id: 'certant',
        position: 'Full-stack Developer',
        company: 'Certant',
        description: '',
        type: 'full-time',
        startDate: new Date('2018-11-30'),
        endDate: new Date('2016-06-01'),
        projects: [],
        skills: ['js', 'html','css'], //TODO: complete
    },



    {
        id: 'summa',
        position: 'Front-end Developer',
        company: 'Summa Sport',
        description: '',
        type: 'freelance',
        startDate: new Date('2023-01-01'), //TODO: check
        endDate: new Date('2023-01-01'), //TODO: check
        projects: [],
        skills: ['react', 'js', 'typescript', 'html','css'],
    },
    {
        id: 'indigo',
        position: 'Front-end Developer',
        company: 'Indigo',
        description: '',
        type: 'freelance',
        startDate: new Date('2023-01-01'), //TODO: check
        endDate: new Date('2023-01-01'), //TODO: check
        projects: [],
        skills: ['react-native', 'js', 'typescript'],
    },
    {
        id: 'guayerd',
        position: 'Full-stack Developer',
        company: 'Guayerd',
        description: '',
        type: 'freelance',
        startDate: new Date('2023-01-01'), //TODO: check
        endDate: new Date('2023-01-01'), //TODO: check
        projects: [],
        skills: ['react', 'js', 'node', 'sql', 'typescript', 'html','css'],
    },

]
