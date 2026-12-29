import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import type { Project } from "../../data/projects";
import styles from "./ProjectCard.module.css";

import { memo } from "react";
interface ProjectCardProps {
  project: Project;
  index: number;
  // h3 under the "Featured Projects" h2 on the home page,
  // h2 on the Projects page where the page title is the h1
  headingLevel?: "h2" | "h3";
}

function ProjectCard({ project, index, headingLevel = "h3" }: ProjectCardProps) {
  const Heading = headingLevel;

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

      <Heading className={styles.title}>{project.title}</Heading>

      <p className={styles.description}>{project.description}</p>

      <div className={styles.technologies}>
        {project.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>
    </article>
  );
}

export default memo(ProjectCard);
