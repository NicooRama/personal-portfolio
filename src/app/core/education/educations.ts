import {Education} from "@/app/core/education/education.interface";

export const educations: Education[] = [
    {
        id: 'utn',
        degree: 'Information Systems Engineering',
        institution: {
            name: 'Universidad Tecnológica Nacional',
            logo: require('./assets/utn.png'),
        },
        startDate: new Date('2013-03-01T12:00:00Z'),
        endDate: new Date('2021-08-15T12:00:00Z'),
    }
]
