import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import portrait from "../../assets/images/Hayley_portrait.png";
import styles from "./Hero.module.css";

import { useLenis } from "lenis/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  const scrollToIntroduction = () => {
    const section = document.getElementById("about");

    if (!section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  /*
   * Scroll animation
   * ----------------
   * The hero sits inside a tall "track" (see .track in Hero.module.css) and is
   * position: sticky, so it stays on screen while the user scrolls the first
   * part of the page. During that scroll:
   *   1. the name slides down and off to the bottom left
   *   2. the portrait drops down and tilts
   *   3. the spheres drift away to the right
   * Then the Introduction section slides up over the hero.
   *
   * scrub ties the animation to the scrollbar instead of time, so it moves at
   * the user's scrolling speed and plays backwards when they scroll up.
   *
   * The intro animation above uses yPercent/y/opacity. This one uses x/y,
   * xPercent/yPercent and rotation on the same elements, so the two never
   * overwrite each other.
   */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop and tablet only (the mobile hero is a simple stacked layout),
      // and skipped for users who prefer reduced motion.
      // Keep this in sync with the media query for .track in Hero.module.css.
      mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            scrollTrigger: {
              start: 0, // as soon as the user starts scrolling (the hero is first on the page)
              end: "+=80%", // ...and finished after scrolling 80% of the screen height
              // scrub: 1 = the animation takes 1 second to "catch up" with the scrollbar,
              // which smooths out jumpy mouse-wheel scrolling (true = follow instantly)
              scrub: 1,
            },
            defaults: { ease: "none" }, // linear, so the motion follows the scroll exactly
          })
          // 1. Name slides down and off the bottom-left corner
          //    (one word slightly after the other, easing in and out for a softer start and stop)
          .to(`.${styles.word}`, { x: "-70vw", y: "70vh", stagger: 0.1, ease: "power1.inOut" }, 0)
          // 2. Portrait drops down and tilts
          .to(`.${styles.portrait}`, { xPercent: -40, yPercent: 70, rotation: -8 }, 0)
          // 3. Spheres drift to the right and grow a little
          .to(`.${styles.decorations}`, { xPercent: 40, yPercent: 20, scale: 1.3 }, 0);
      });

      // Undo the animation when the component unmounts (e.g. changing page)
      return () => mm.revert();
    },
    { scope: heroRef },
  );

  return (
    // The track adds extra scroll space for the sticky hero (desktop only)
    <div className={styles.track}>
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
            I'm a passionate web developer based in Malta, specializing in creating engaging and
            user-friendly digital experiences.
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
          <button type="button" className={styles.scrollLabel} onClick={scrollToIntroduction}>
            Scroll To Explore
          </button>
        </div>
      </section>
    </div>
  );
}

export default Hero;
