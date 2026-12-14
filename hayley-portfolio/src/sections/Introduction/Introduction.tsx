import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import styles from "./Introduction.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Introduction() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(`.${styles.reveal}`, {
        opacity: 0,
        y: 50,
        duration: 1,
        stagger: 0.2,

        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className={styles.introduction}
      aria-labelledby="about-heading"
      tabIndex={-1}
    >
      {/* Section label */}

      <div className={`${styles.header} ${styles.reveal}`}>
        <span>01 / A Little About Me</span>
        <span aria-hidden="true">✦</span>
      </div>

      {/* Main heading */}
      <h2 id="about-heading" className={`${styles.title} ${styles.reveal}`}>
        A curious mind.
        <em>A creative eye.</em>A developer at heart.
      </h2>

      {/* Introduction content */}
      <div className={styles.content}>
        <div className={`${styles.details} ${styles.reveal}`}>
          <span>Based In</span>
          <p>Malta, EU.</p>

          <span>Focused On</span>
          <p>Design & Technology</p>
        </div>

        <div className={`${styles.description} ${styles.reveal}`}>
          <p>
            I'm Hayley, a Creative Computing student with a passion for
            front-end development, user experience and digital design.
          </p>

          <p>
            I enjoy bringing ideas to life through thoughtful design, creative
            problem-solving and meaningful digital experiences.
          </p>

          <Link to="/about" className={styles.aboutLink}>
            More about me
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className={styles.footer}>
        <span>Create. Develop. Explore.</span>
        <span>✧</span>
      </div>
    </section>
  );
}

export default Introduction;
