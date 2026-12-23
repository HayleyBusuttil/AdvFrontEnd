import ProjectCard from "../../components/ProjectCard/ProjectCard";
import styles from "./Projects.module.css";

import {useAppDispatch, useAppSelector} from "../../store/hooks";
import {fetchProjects, setActiveCategory,} from "../../store/projectsSlice";
import type { FilterCategory } from "../../store/projectsSlice";

const categories: FilterCategory[] = [
  "All",
  "Web Development",
  "UI/UX Design",
  "Creative Technology",
];

function Projects() {
  const dispatch = useAppDispatch();

  const projects = useAppSelector(
    (state) => state.projects.items,
  );

  const activeCategory = useAppSelector(
    (state) => state.projects.activeCategory,
  );

  const status = useAppSelector(
    (state) => state.projects.status,
  );

  const error = useAppSelector(
    (state) => state.projects.error,
  );

  const filteredProjects = projects.filter(
    (project) => activeCategory === "All" || project.category === activeCategory,
  );

  return (
    <main id="main-content" className={styles.page} tabIndex={-1}>
      <div className={styles.header}>
        <span>01 / The Portfolio</span>
        <span aria-hidden="true">✦</span>
      </div>

      <h1 className={styles.heading}>
        From ideas
        <em>to reality.</em>
      </h1>

      <p className={styles.description}>
        A collection of projects exploring development, design, research and creative technology.
        Each project represents an opportunity to learn, experiment and bring an idea to life.
      </p>

      {/* Project filters */}

      <div className={styles.filters} role="group" aria-label="Filter projects by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`${styles.filterButton} ${activeCategory === category ? styles.active : ""}`}
            onClick={() => dispatch(setActiveCategory(category))}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Results counter */}

      <div className={styles.galleryHeader}>
        <span role="status">
          Showing {filteredProjects.length} of {projects.length} projects
        </span>
      </div>

      {(status === "idle" || status === "loading") && (
        <p role="status">Loading projects...</p>
      )}

      {status === "failed" && (
        <div className={styles.emptyState}>
          <p role="alert">{error}</p>

          <button
            type="button"
            onClick={() => dispatch(fetchProjects())}
          >
            Try again
          </button>
        </div>
      )}

      {/* Project gallery */}
      <div className={styles.gallery}>
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} index={projects.indexOf(project)} />
        ))}
      </div>

      {/* Empty state */}

      {status === "succeeded" && filteredProjects.length === 0 && (
        <div className={styles.emptyState}>
          <p>No projects found in this category.</p>

          <button type="button" onClick={() => dispatch(setActiveCategory("All"))}>
            View all projects
          </button>
        </div>
      )}

      <div className={styles.footer}>Design · Develop · Experiment</div>
    </main>
  );
}

export default Projects;
