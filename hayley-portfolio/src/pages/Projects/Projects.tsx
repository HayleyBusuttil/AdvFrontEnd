import { useState } from "react";

import ProjectCard from "../../components/ProjectCard/ProjectCard";
import { projects } from "../../data/projects";
import type { ProjectCategory } from "../../data/projects";

import styles from "./Projects.module.css";

type FilterCategory = "All" | ProjectCategory;

const categories: FilterCategory[] = [
  "All",
  "Web Development",
  "UI/UX Design",
  "Creative Technology",
];

function Projects() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");

  const filteredProjects = projects.filter(
    (project) =>
      activeCategory === "All" || project.category === activeCategory,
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
        A collection of projects exploring development, design, research and
        creative technology. Each project represents an opportunity to learn,
        experiment and bring an idea to life.
      </p>

      {/* Project filters */}

      <div
        className={styles.filters}
        role="group"
        aria-label="Filter projects by category"
      >
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`${styles.filterButton} ${
              activeCategory === category ? styles.active : ""
            }`}
            onClick={() => setActiveCategory(category)}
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

      {/* Project gallery */}

      <div className={styles.gallery}>
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={projects.indexOf(project)}
          />
        ))}
      </div>

      {/* Empty state */}

      {filteredProjects.length === 0 && (
        <div className={styles.emptyState}>
          <p>No projects found in this category.</p>

          <button type="button" onClick={() => setActiveCategory("All")}>
            View all projects
          </button>
        </div>
      )}

      <div className={styles.footer}>Design · Develop · Experiment</div>
    </main>
  );
}

export default Projects;
