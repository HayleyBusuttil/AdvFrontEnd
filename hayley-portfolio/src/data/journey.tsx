export interface JourneyItem {
    id: string;
    period: string;
    title: string;
    organisation: string;
    description: string;
    skills: string[];
}

export const journeyItems: JourneyItem[] = [
    {
        id: 'foundation',
        period: 'The Foundation',
        title: 'Discovering Technology',
        organisation: 'Personal Development',
        description:
            'Developing an interest in technology, creativity and digital experiences.',
        skills: ['Creativity', 'Problem Solving']
    },
    {
        id: 'education',
        period: 'Higher Education',
        title: 'Creative Computing',
        organisation: 'MCAST',
        description:
            'Pursuing a BSc (Hons) in Creative Computing, combining software development, interactive experiences and creative design.',
        skills: ['Web Development', 'Programming', 'UI/UX']
    },
    {
        id: 'experience',
        period: 'Professional Experience',
        title: 'Industry Experience',
        organisation: 'MITA',
        description:
            'Developing practical industry experience through software testing, interface design and development.',
        skills: ['Playwright', 'React', 'Azure DevOps']
    },
    {
        id: 'research',
        period: 'The Present',
        title: 'Research & Development',
        organisation: 'Final Year Dissertation',
        description:
            'Investigating guided, exploratory and hybrid interaction models within e-commerce web applications.',
        skills: ['UX Research', 'React', 'User Testing']
    }
];