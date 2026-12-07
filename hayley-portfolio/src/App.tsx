import { Routes, Route } from 'react-router-dom';

import ThemeProvider from './components/ThemeProvider/ThemeProvider';
import Navbar from './components/Navbar/Navbar';

import HomePage from './pages/Home/HomePage';
import AboutPage from './pages/About/AboutPage';
import ProjectsPage from './pages/Projects/Projects';
import JourneyPage from './pages/Journey/Journey';
import ContactPage from './pages/Contact/Contact';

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