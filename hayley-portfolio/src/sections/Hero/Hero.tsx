import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import portrait from "../../assets/images/Hayley_portrait.png";
import styles from "./Hero.module.css";

import { useLenis } from "lenis/react";

gsap.registerPlugin(useGSAP);

function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  const scrollToIntroduction = () => {
    const section = document.getElementById("about");

    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (lenis) {
      lenis.scrollTo(section, {
        immediate: reducedMotion,
      });
    } else {
      section.scrollIntoView({
        behavior: reducedMotion ? "instant" : "smooth",
      });
    }

    section.focus({ preventScroll: true });
  };
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      gsap.from(`.${styles.word}`, {
        yPercent: 110,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
      });

      gsap.from(`.${styles.reveal}`, {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.4,
        stagger: 0.15,
      });
    },
    { scope: heroRef },
  );

  return (
    <section
      id="home"
      ref={heroRef}
      className={styles.hero}
      aria-labelledby="home-heading"
      tabIndex={-1}
    >
      {/* Introduction label */}
      <div className={`${styles.kicker} ${styles.reveal}`}>
        <span>Hi, my name is</span>
      </div>

      {/* Main heading */}
      <h1 id="home-heading" className={styles.title}>
        <span className={styles.word}>Hayley</span>
        <span className={`${styles.word} ${styles.outline}`}>Busuttil</span>
      </h1>

      {/* Portrait image */}
      <div className={`${styles.portrait} ${styles.reveal}`}>
        <img src={portrait} alt="Hayley Busuttil" />
      </div>

      {/* Decoration */}
      <div className={styles.decorations} aria-hidden="true">
        <div className={styles.sphere} />
        <div className={styles.smallSphere} />
        <div className={styles.topRing} />
        <div className={styles.bottomRing} />
        <span className={styles.sparkle}>✦</span>
        <div className={styles.dot} />
        <span className={styles.topLeftSparkle}>✦</span>
        <div className={styles.topLeftDot} />
      </div>

      {/* Introduction */}
      <div className={`${styles.introduction} ${styles.reveal}`}>
        <p>
          I'm a passionate web developer based in Malta, specializing in
          creating engaging and user-friendly digital experiences.
        </p>
      </div>

      {/* Call to action */}
      <div className={`${styles.actions} ${styles.reveal}`}>
        <Link to="/#projects" className={styles.projectLink}>
          <span>
            View
            <br />
            Projects
          </span>
          <ArrowUpRight size={20} aria-hidden="true" />
        </Link>
        <button
          type="button"
          className={styles.scrollLabel}
          onClick={scrollToIntroduction}
        >
          Scroll To Explore
        </button>
      </div>
    </section>
  );
}

export default Hero;
