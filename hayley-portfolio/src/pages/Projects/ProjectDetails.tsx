import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "../../data/projects";
import styles from "./ProjectDetails.module.css";

function ProjectDetails() {
    const { projectId } = useParams();
    const project = projects.find(
        (project) => project.id === projectId,
    );

    if (!project) {
        return (
            <main id="main-content" className={styles.page} tabIndex={-1}>
                <h1>Project not found</h1>
                <Link to="/projects">Back to projects</Link>
            </main>
        );
    }

    return (
        <main id="main-content" className={styles.page} tabIndex={-1}>
            <Link to="/projects" className={styles.backLink}>
                <ArrowLeft size={18} aria-hidden="true" />
                Back to projects
            </Link>

            <header className={styles.header}>
                <span className={styles.category}>
                    {project.category}
                </span>

                <h1 className={styles.title}>
                    {project.title}
                </h1>

                <p className={styles.description}>
                    {project.description}
                </p>

                <div className={styles.technologies}>
                    {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                    ))}
                </div>
                {project.liveURL && (
                    <div className={styles.actions}>
                        <a
                            href={project.liveURL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.liveButton}
                        >
                            View Live Project
                            <ArrowUpRight size={18} aria-hidden="true" />
                        </a>
                    </div>
                )}
            </header>

            <div className={styles.preview}>
                {project.image ? (
                    <img
                        src={project.image}
                        alt={`${project.title} project preview`}
                    />
                ) : (
                    <span>{project.title}</span>
                )}
            </div>
        </main>
    );
}
export default ProjectDetails;