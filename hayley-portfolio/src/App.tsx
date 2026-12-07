import { Routes, Route } from 'react-router-dom';

import ThemeProvider from './components/ThemeProvider/ThemeProvider';
import Navbar from './components/Navbar/Navbar';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/Projects';
import JourneyPage from './pages/Journey';
import ContactPage from './pages/Contact';


import { useScrollToTop } from './hooks/useScrollToTop';

function App() {

    useScrollToTop();

    return (
        <ThemeProvider>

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