import {Job} from "@/app/core/jobs/job.interface";

export const jobs: Job[] = [
    {
        id: 'pro',
        position: 'Sr Front-end Developer',
        company: {
            name: 'PRO Internacional',
            logo: require('./assets/pro.jpg'),
        },
        description: 'Developer of the company\'s main front-ends.' +
            ' Promote good development and process practices within the company, such as unit tests, component libraries, code quality, pipeline structure, etc. ' +
            'becoming a reference within it.',
        type: 'contract',
        startDate: new Date('2023-04-01T12:00:00Z'),
        endDate: undefined,
        projects: [],
        skills: ['react', 'js', 'typescript', 'html', 'css'],
    },
    {
        id: 'pedidosya',
        position: 'Sr Front-end Developer',
        company: {
            name: 'PedidosYa',
            logo: require('./assets/pedidosya.jpg'),
        },
        description: 'Development of the company\'s main webview application. Technical frontend lead. Advocate fortechnical qualityand robust software. Co-interviewer in hiring process. Coordination and execution of deployments to production. Participation in cross-company technical meetings.',
        type: 'full-time',
        startDate: new Date('2021-11-01T12:00:00Z'),
        endDate: new Date('2023-04-01T12:00:00Z'),
        projects: [],
        skills: ['react', 'js', 'typescript', 'html', 'css'],
    },
    {
        id: '123segurolead',
        position: 'Team Leader',
        company: {
            name: '123Seguro',
            logo: require('./assets/123seguro.jpg'),
        },
        description: 'Participation in architecture meetings alongside other leaders of the area. Performance evaluations. Priority setting. Planning and management of team tasks. Coordination and execution of deployments to production.',
        type: 'full-time',
        startDate: new Date('2021-04-01T12:00:00Z'),
        endDate: new Date('2021-11-01T12:00:00Z'),
        projects: [],
        skills: ['react', 'react-native', 'node', 'mongo', 'js', 'typescript', 'html', 'css', 'docker'],
    },
    {
        id: '123segurodev',
        position: 'Full-stack Developer',
        company: {
            name: '123Seguro',
            logo: require('./assets/123seguro.jpg'),
        },
        description: 'Development of web applications, in front-end, and back-end, using mainly React and Node. Design and development of core APIs of the company as technical referrer.',
        type: 'full-time',
        startDate: new Date('2018-12-01T12:00:00Z'),
        endDate: new Date('2021-04-01T12:00:00Z'),
        projects: [],
        skills: ['react', 'react-native', 'node', 'mongo', 'js', 'typescript', 'html', 'css', 'docker'],
    },
    {
        id: 'certant',
        position: 'Full-stack Developer',
        company: {
            name: 'Certant',
            logo: require('./assets/certant.jpg'),
        },
        description: '',
        type: 'full-time',
        startDate: new Date('2016-06-01T12:00:00Z'),
        endDate: new Date('2018-11-30T12:00:00Z'),
        projects: [],
        skills: ['js', 'html', 'css'], //TODO: complete
    },


    {
        id: 'summa',
        position: 'Front-end Developer',
        company: {
            name: 'Summa Sports',
            logo: require('./assets/summa.png'),
        },
        description: '',
        type: 'freelance',
        startDate: new Date('2023-01-01T12:00:00Z'), //TODO: check
        endDate: new Date('2023-01-01T12:00:00Z'), //TODO: check
        projects: [],
        skills: ['react', 'js', 'typescript', 'html', 'css'],
    },
    {
        id: 'indigo',
        position: 'Front-end Developer',
        company: {
            name: 'Indigo',
            logo: require('./assets/indigo.jpg'),
        },
        description: '',
        type: 'freelance',
        startDate: new Date('2023-01-01T12:00:00Z'), //TODO: check
        endDate: new Date('2023-01-01T12:00:00Z'), //TODO: check
        projects: [],
        skills: ['react-native', 'js', 'typescript'],
    },
    {
        id: 'guayerd',
        position: 'Full-stack Developer',
        company: {
            name: 'Guayerd',
            logo: require('./assets/guayerd.jpg'),
        },
        description: '',
        type: 'freelance',
        startDate: new Date('2023-01-01T12:00:00Z'), //TODO: check
        endDate: new Date('2023-01-01T12:00:00Z'), //TODO: check
        projects: [],
        skills: ['react', 'js', 'node', 'sql', 'typescript', 'html', 'css'],
    },

]
