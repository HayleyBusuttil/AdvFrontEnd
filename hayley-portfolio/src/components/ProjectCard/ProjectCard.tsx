import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import type { Project } from "../../data/projects";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <Link
        to={`/projects/${project.id}`}
        className={styles.preview}
        aria-label={`View ${project.title} project details`}
      >
        {project.image ? (
          <img src={project.image} alt={`${project.title} project preview`} loading="lazy" />
        ) : (
          <span className={styles.placeholder}>{project.title}</span>
        )}

        <span className={styles.arrow}>
          <ArrowUpRight size={22} aria-hidden="true" />
        </span>
      </Link>

      <div className={styles.meta}>
        <span>{String(index + 1).padStart(2, "0")}</span>

        <span>{project.category}</span>
      </div>

      <h3 className={styles.title}>{project.title}</h3>

      <p className={styles.description}>{project.description}</p>

      <div className={styles.technologies}>
        {project.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>
    </article>
  );
}

export default ProjectCard;
