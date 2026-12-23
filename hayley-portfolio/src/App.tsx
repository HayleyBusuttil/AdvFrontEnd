import { lazy, Suspense, useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import ThemeProvider from "./components/ThemeProvider/ThemeProvider";
import Navbar from "./components/Navbar/Navbar";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary";
import PageLoader from "./components/PageLoader/PageLoader";

// Home is the landing page, so it loads normally (users always need it first).
import HomePage from "./pages/Home/HomePage";
import { useScrollToTop } from "./hooks/useScrollToTop";

import { useAppDispatch } from "./store/hooks";
import { fetchProjects } from "./store/projectsSlice";

// Route-level code splitting: each page below becomes its own JS file
// and is only downloaded when the user visits that route.
const AboutPage = lazy(() => import("./pages/About/AboutPage"));
const ProjectsPage = lazy(() => import("./pages/Projects/Projects"));
const JourneyPage = lazy(() => import("./pages/Journey/Journey"));
const ContactPage = lazy(() => import("./pages/Contact/Contact"));
const NotFoundPage = lazy(() => import("./pages/NotFound/NotFound"));

const pageTitles: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/projects": "Projects",
  "/journey": "My Journey",
  "/contact": "Contact",
};

const ProjectDetails = lazy(() => import("./pages/Projects/ProjectDetails"));

function App() {
  useScrollToTop();
  const { pathname, hash } = useLocation();
  const previousLocation = useRef({ pathname, hash });

  useEffect(() => {
    const pageTitle = pathname.startsWith("/projects/")
      ? "Project Details"
      : (pageTitles[pathname] ?? "Page Not Found");

    document.title = `${pageTitle} | Hayley Busuttil`;

    if (previousLocation.current.pathname !== pathname || previousLocation.current.hash !== hash) {
      const focusTarget = hash
        ? document.getElementById(hash.slice(1))
        : document.getElementById("main-content");

      focusTarget?.focus({
        preventScroll: true,
      });
    }

    previousLocation.current = { pathname, hash };
  }, [pathname, hash]);

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  return (
    <ThemeProvider>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      {/* Navbar stays outside Suspense/ErrorBoundary so the menu is always available */}
      <Navbar />

      {/* ErrorBoundary: shows a friendly message if a lazy page fails to load */}
      <ErrorBoundary>
        {/* Suspense: shows the PageLoader while a lazy page is downloading */}
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects">
              <Route index element={<ProjectsPage />} />
              <Route path=":projectId" element={<ProjectDetails />} />
            </Route>
            <Route path="/journey" element={<JourneyPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </ThemeProvider>
  );
}

export default App;
