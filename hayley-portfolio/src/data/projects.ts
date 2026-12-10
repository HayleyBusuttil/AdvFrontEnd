import ecommerceImage from '../assets/images/ecommerce.png';
import lostInTheWoodsImage from '../assets/images/lostinthewood.png';
import printTechVRImage from '../assets/images/Printtech.png';

export interface Project {
    id: string;
    title: string;
    category: string;
    description: string;
    technologies: string[];
    image?: string;
    featured: boolean;
}

export const projects: Project[] = [
    {
        id: 'ecommerce-ux',
        title: 'E-Commerce UX',
        category: 'Research & Web Development',
        description:
            'Exploring guided, exploratory and hybrid interaction models in e-commerce applications.',
        technologies: ['React', 'TypeScript', 'UX Research'],
        featured: true,
        image: ecommerceImage
    },
    {
        id: 'lost-in-the-woods',
        title: 'Lost in the Woods',
        category: 'Interactive Game Design',
        description:
            'An atmospheric adventure game website concept focused on mystery, exploration and storytelling.',
        technologies: ['Figma', 'UI/UX', 'Prototyping'],
        featured: true,
        image: lostInTheWoodsImage
    },
    {
        id: 'printtech-vr',
        title: 'PrintTech VR',
        category: 'Immersive Technology',
        description:
            'A proposed virtual reality training application for operating a 3D printer.',
        technologies: ['Unity', 'XR', 'Training Design'],
        featured: true,
        image: printTechVRImage
    }
];