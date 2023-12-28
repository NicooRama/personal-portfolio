export interface Education {
    id: string;
    degree: string;
    institution: {
        name: string;
        logo: string;
    };
    startDate: Date;
    endDate?: Date;
}
