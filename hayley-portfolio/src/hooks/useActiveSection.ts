import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { navigationItems } from '../data/navigation';

export function useActiveSection() {

    const [activeSection, setActiveSection] = useState('home');
    const { pathname } = useLocation();

    useEffect(() => {
        if (pathname !== '/') return;

        const updateActiveSection = () => {
            const marker = window.innerHeight * 0.4;

            let current = 'home';

            navigationItems.forEach(item => {
                const section = document.getElementById(item.id);
                if (
                    section &&
                    section.getBoundingClientRect().top <= marker
                ) {
                    current = item.id;
                }
            });
            setActiveSection(current);
        };

        updateActiveSection();

        window.addEventListener('scroll', updateActiveSection);
        window.addEventListener('resize', updateActiveSection);

        return () => {
            window.removeEventListener('scroll', updateActiveSection);
            window.removeEventListener('resize', updateActiveSection);
        };

    }, [pathname]);
    if (pathname !== '/') {
        return pathname.split('/')[1];
    }
    return activeSection;
}