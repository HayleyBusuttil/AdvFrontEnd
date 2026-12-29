import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import portrait from "../../assets/images/Hayley_portrait.webp";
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

      /*
       * Page-load animation
       * -------------------
       * One timeline, so every part enters in order. The numbers at the end of
       * each line are start times in seconds; "<" means "at the same time as
       * the previous step" and "<0.2" means "0.2s after the previous step starts".
       * expo.out starts fast and settles very slowly, which feels calm and polished.
       */
      gsap
        .timeline({ defaults: { ease: "expo.out", duration: 1.6 } })
        // 1. The small "Hi, my name is" label fades in
        .from(`.${styles.kicker}`, { opacity: 0, y: 20, duration: 1 }, 0.1)
        // 2. The name glides in from opposite sides: "Hayley" (index 0) from the
        //    left, "Busuttil" (index 1) from the right, with a slight lean (skewX)
        //    that straightens as it lands
        .from(
          `.${styles.word}`,
          {
            xPercent: (index) => (index === 0 ? -40 : 40),
            skewX: (index) => (index === 0 ? 8 : -8),
            opacity: 0,
            stagger: 0.12,
          },
          0.2,
        )
        // 3. The portrait is revealed from the bottom up, like a curtain opening.
        //    clip-path: inset(top right bottom left); 100% from the top hides it all.
        //    "round ..." gives the clip the same arch shape as the photo's border-radius.
        //    clearProps removes the clip-path afterwards so the shadow shows again.
        .fromTo(
          `.${styles.portrait}`,
          { clipPath: "inset(100% 0% 0% 0% round 48% 48% 4px 4px)", y: 60 },
          {
            clipPath: "inset(0% 0% 0% 0% round 48% 48% 4px 4px)",
            y: 0,
            duration: 1.8,
            clearProps: "clipPath",
          },
          "<0.25",
        )
        // 4. The spheres float in softly
        .from(`.${styles.decorations}`, { opacity: 0, y: 40, duration: 2 }, "<0.2")
        // 5. Finally the text and buttons fade up
        .from(
          [`.${styles.introduction}`, `.${styles.actions}`],
          { opacity: 0, y: 30, duration: 1.2, stagger: 0.12 },
          "<0.4",
        );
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
   * Then the Introduction section slides up over the hero like a card,
   * while the hero shrinks and fades behind it.
   *
   * scrub ties the animation to the scrollbar instead of time, so it moves at
   * the user's scrolling speed and plays backwards when they scroll up.
   *
   * The page-load animation above moves things with xPercent/skewX (name),
   * clipPath/y (portrait) and y (spheres). This one uses x/y (name) and
   * xPercent/yPercent/rotation/scale (portrait and spheres), so the two never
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
          // 0. The small label, intro text and buttons fade up and away first,
          //    so the name has a clear path (yPercent = % of the element's own height).
          //    These elements also fade in on page load, so fromTo() gives the exact
          //    start values: a plain to() would record whatever opacity they had when
          //    this timeline was created (0 during the load animation) and hide them.
          //    immediateRender: false stops it from showing them before the load fade.
          .fromTo(
            [`.${styles.kicker}`, `.${styles.introduction}`, `.${styles.actions}`],
            { opacity: 1, yPercent: 0 },
            { opacity: 0, yPercent: -40, duration: 0.25, immediateRender: false },
            0,
          )
          // 1. Name slides down and off the bottom-left corner
          //    (one word slightly after the other, easing in and out for a softer start and stop)
          .to(`.${styles.word}`, { x: "-70vw", y: "70vh", stagger: 0.1, ease: "power1.inOut" }, 0)
          // 2. Portrait drops down and tilts
          .to(`.${styles.portrait}`, { xPercent: -40, yPercent: 70, rotation: -8 }, 0)
          // 3. Spheres drift to the right and grow a little
          .to(`.${styles.decorations}`, { xPercent: 40, yPercent: 20, scale: 1.3 }, 0);

        // 4. As the Introduction section slides over, the hero sinks back a little
        //    (shrinks and fades), which gives the page a sense of depth.
        //    The trigger is the Introduction: from when its top enters the bottom of
        //    the screen ("top bottom") until its top reaches the top ("top top").
        gsap.to(heroRef.current, {
          scale: 0.92,
          opacity: 0.4,
          ease: "none",
          scrollTrigger: {
            trigger: document.getElementById("about"),
            start: "top bottom",
            end: "top top",
            scrub: 1,
          },
        });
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
        <div className={styles.kicker}>
          <span>Hi, my name is</span>
        </div>

        {/* Main heading */}
        <h1 id="home-heading" className={styles.title}>
          <span className={styles.word}>Hayley</span>
          <span className={`${styles.word} ${styles.outline}`}>Busuttil</span>
        </h1>

        {/* Portrait image */}
        <div className={styles.portrait}>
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
        <div className={styles.introduction}>
          <p>
            I'm a passionate web developer based in Malta, specializing in creating engaging and
            user-friendly digital experiences.
          </p>
        </div>

        {/* Call to action */}
        <div className={styles.actions}>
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
