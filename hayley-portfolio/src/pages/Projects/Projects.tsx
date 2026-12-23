import ProjectCard from "../../components/ProjectCard/ProjectCard";
import ProjectFilters from "../../components/ProjectFilters/ProjectFilters";
import styles from "./Projects.module.css";

import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchProjects, setActiveCategory } from "../../store/projectsSlice";
import type { FilterCategory } from "../../store/projectsSlice";

const categories: FilterCategory[] = [
  "All",
  "Web Development",
  "UI/UX Design",
  "Creative Technology",
];

// Projects is the container: it reads the projects and the selected filter from
// Redux and passes them down to presentational components (ProjectFilters, ProjectCard).
function Projects() {
  const dispatch = useAppDispatch();

  const projects = useAppSelector((state) => state.projects.items);

  const activeCategory = useAppSelector((state) => state.projects.activeCategory);

  const status = useAppSelector((state) => state.projects.status);

  const error = useAppSelector((state) => state.projects.error);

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

      {/* Project filters: clicking one saves the new category in Redux */}
      <ProjectFilters
        categories={categories}
        activeCategory={activeCategory}
        onSelect={(category) => dispatch(setActiveCategory(category))}
      />

      {/* Results counter */}

      <div className={styles.galleryHeader}>
        <span role="status">
          Showing {filteredProjects.length} of {projects.length} projects
        </span>
      </div>

      {(status === "idle" || status === "loading") && <p role="status">Loading projects...</p>}

      {status === "failed" && (
        <div className={styles.emptyState}>
          <p role="alert">{error}</p>

          <button type="button" onClick={() => dispatch(fetchProjects())}>
            Try again
          </button>
        </div>
      )}

      {/* Project gallery */}
      <div className={styles.gallery}>
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={projects.indexOf(project)}
            headingLevel="h2"
          />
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
