import { useRef } from "react";
import { Link } from "react-router-dom";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ProjectCard from "../../components/ProjectCard/ProjectCard";
import { projects } from "../../data/projects";

import styles from "./FeaturedProjects.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const featuredProjects = projects.filter((project) => project.featured);

  /* Scroll reveal */

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(`.${styles.reveal}`, {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.15,

        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  /* Horizontal gallery navigation */
  const scrollGallery = (direction: number) => {
    const gallery = galleryRef.current;

    if (!gallery) return;

    const card = gallery.firstElementChild;

    if (!card) return;

    const gap = parseFloat(getComputedStyle(gallery).columnGap) || 0;

    const distance = card.getBoundingClientRect().width + gap;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    gallery.scrollBy({
      left: direction * distance,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={styles.featured}
      aria-labelledby="featured-projects-heading"
      tabIndex={-1}
    >

      {/* Section header */}
      <div className={`${styles.header} ${styles.reveal}`}>
        <span>02 / Selected Work</span>
        <span aria-hidden="true">✦</span>
      </div>

      {/* Heading */}
      <h2 id="featured-projects-heading" className={`${styles.heading} ${styles.reveal}`}>
        Ideas brought
        <em>to life.</em>
      </h2>

      {/* Gallery controls */}
      <div className={`${styles.controls} ${styles.reveal}`}>
        <p>Exploring the intersection of design and technology.</p>

        <div className={styles.buttons}>
          <button
            type="button"
            onClick={() => scrollGallery(-1)}
            aria-label="Previous project"
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollGallery(1)}
            aria-label="Next project"
          >
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Project gallery */}
      <div
        ref={galleryRef}
        className={`${styles.gallery} ${styles.reveal}`}
        data-lenis-prevent-horizontal
        tabIndex={0}
        role="region"
        aria-label="Featured project gallery"
      >
        {featuredProjects.map((project, index) => (
          <div className={styles.galleryItem} key={project.id}>
            <ProjectCard project={project} index={index} />
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <span>Design · Develop · Create</span>

        <Link to="/projects" className={styles.viewAll}>
          View all projects
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default FeaturedProjects;
