import {Skill} from "@/app/core/skills/skill.interface";

export const skills: Map<string, Skill> = new Map<string, Skill>([
    ['react', {
        id: 'react',
        name: 'React',
        image: require('./assets/react.png'),
        weight: 1,
    }],
    ['react-native', {
        id: 'react-native',
        name: 'React Native',
        image: require('./assets/react.png'),
        weight: 1,
    }],
    ['js', {
        id: 'js',
        name: 'JavaScript',
        image: require('./assets/javascript.png'),
        weight: 2,
    }],
    ['html', {
        id: 'html',
        name: 'HTML',
        image: require('./assets/html.png'),
        weight: 3,
    }],
    ['css', {
        id: 'css',
        name: 'CSS',
        image: require('./assets/css.png'),
        weight: 4,
    }],
    ['mongo', {
        id: 'mongo',
        name: 'MongoDB',
        image: require('./assets/mongodb.png'),
        weight: 5,
    }],
    ['docker', {
        id: 'docker',
        name: 'Docker',
        image: require('./assets/mongodb.png'),
        weight: 5,
    }],
    ['next', {
        id: 'next',
        name: 'Next.js',
        image: require('./assets/next.png'),
        weight: 6,
    }],
    ['node', {
        id: 'node',
        name: 'Node.js',
        image: require('./assets/node.svg'),
        weight: 7,
    }],
    ['typescript', {
        id: 'typescript',
        name: 'TypeScript',
        image: require('./assets/typescript.png'),
        weight: 8,
    }],
    ['sql', {
        id: 'sql',
        name: 'SQL',
        weight: 8,
    }],
    ['python', {
        id: 'python',
        name: 'Python',
        weight: 8,
    }],
]);
