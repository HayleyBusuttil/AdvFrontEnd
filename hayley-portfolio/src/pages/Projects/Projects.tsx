import ProjectCard from "../../components/ProjectCard/ProjectCard";
import { projects } from "../../data/projects";

import styles from "./Projects.module.css";

function Projects() {
  return (
    <main className={styles.page}>
      <div className={styles.header}>
        <span>01 / The Portfolio</span>
        <span aria-hidden="true">✦</span>
      </div>

      <h1 className={styles.heading}>
        From ideas
        <em>to reality.</em>
      </h1>

      <p className={styles.description}>
        A collection of projects exploring development,
        design, research and creative technology.
        Each project represents an opportunity to learn,
        experiment and bring an idea to life.
      </p>

      <div className={styles.galleryHeader}>
        <span>Showing {projects.length} projects</span>
      </div>

      <div className={styles.gallery}>
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
          />
        ))}
      </div>

      <div className={styles.footer}>
        Design · Develop · Experiment
      </div>
    </main>
  );
}

export default Projects;