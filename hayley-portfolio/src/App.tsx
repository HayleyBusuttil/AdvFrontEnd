import { useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import ThemeProvider from './components/ThemeProvider/ThemeProvider';
import Navbar from './components/Navbar/Navbar';

import HomePage from './pages/Home/HomePage';
import AboutPage from './pages/About/AboutPage';
import ProjectsPage from './pages/Projects/Projects';
import JourneyPage from './pages/Journey/Journey';
import ContactPage from './pages/Contact/Contact';

import { useScrollToTop } from './hooks/useScrollToTop';

const pageTitles: Record<string, string> = {
    '/': 'Home',
    '/about': 'About',
    '/projects': 'Projects',
    '/journey': 'My Journey',
    '/contact': 'Contact',
};

function App() {
    useScrollToTop();
    const { pathname, hash } = useLocation();
    const previousLocation = useRef({ pathname, hash });

    useEffect(() => {
        document.title =
            `${pageTitles[pathname] ?? 'Page Not Found'} | Hayley Busuttil`;

        if (
            previousLocation.current.pathname !== pathname ||
            previousLocation.current.hash !== hash
        ) {
            const focusTarget = hash
                ? document.getElementById(hash.slice(1))
                : document.getElementById('main-content');

            focusTarget?.focus({
                preventScroll: true,
            });
        }

        previousLocation.current = { pathname, hash };
    }, [pathname, hash]);

    return (
        <ThemeProvider>
            <a className="skip-link" href="#main-content">
                Skip to main content
            </a>
            <Navbar />

            <Routes>

                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/journey" element={<JourneyPage />} />
                <Route path="/contact" element={<ContactPage />} />

            </Routes>

        </ThemeProvider>
    );
}

export default App;