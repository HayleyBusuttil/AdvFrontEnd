export interface NavigationItem {
    label: string;
    id: string;
    path: string;
}

export const navigationItems: NavigationItem[] = [
    {
        label: 'Home',
        id: 'home',
        path: '/#home',
    },
    {
        label: 'About',
        id: 'about',
        path: '/#about',
    },
    {
        label: 'Projects',
        id: 'projects',
        path: '/#projects',
    },
    {
        label: 'Journey',
        id: 'journey',
        path: '/#journey',
    },
    {
        label: 'Contact',
        id: 'contact',
        path: '/#contact',
    }
];