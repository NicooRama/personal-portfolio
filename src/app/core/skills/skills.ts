import {Skill} from "@/app/core/skills/skill.interface";

export const skills: Map<string, Skill> = new Map<string, Skill>([
    ['react', {
        id: 'react',
        name: 'React',
        image: 'skills/react.png',
        weight: 1,
    }],
    ['react-native', {
        id: 'react-native',
        name: 'React Native',
        image: 'skills/react.png',
        weight: 1,
    }],
    ['js', {
        id: 'js',
        name: 'JavaScript',
        image: 'skills/javascript.png',
        weight: 2,
    }],
    ['html', {
        id: 'html',
        name: 'HTML',
        image: 'skills/html.png',
        weight: 3,
    }],
    ['css', {
        id: 'css',
        name: 'CSS',
        image: 'skills/css.png',
        weight: 4,
    }],
    ['mongo', {
        id: 'mongo',
        name: 'MongoDB',
        image: 'skills/mongodb.png',
        weight: 5,
    }],
    ['docker', {
        id: 'docker',
        name: 'Docker',
        image: 'skills/mongodb.png',
        weight: 5,
    }],
    ['next', {
        id: 'next',
        name: 'Next.js',
        image: 'skills/next.png',
        weight: 6,
    }],
    ['node', {
        id: 'node',
        name: 'Node.js',
        image: 'skills/node.svg',
        weight: 7,
    }],
    ['typescript', {
        id: 'typescript',
        name: 'TypeScript',
        image: 'skills/typescript.png',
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
