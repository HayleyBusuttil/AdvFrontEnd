import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLenis } from "lenis/react";

export function useScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const lenis = useLenis();

  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // "Home" (#home) always means the very top of the page. The hero is
      // position: sticky (see Hero.module.css), so its current on-screen position
      // is not where it starts. Scrolling "to" it would land further down the page.
      if (pathname === "/" && hash === "#home") {
        if (lenis) {
          lenis.scrollTo(0, { immediate: reducedMotion });
        } else {
          window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
        }
        return;
      }

      // Scroll to a specific homepage section
      if (pathname === "/" && hash) {
        const section = document.getElementById(hash.substring(1));
        if (!section) return;
        if (lenis) {
          lenis.scrollTo(section, {
            immediate: reducedMotion,
          });
        } else {
          section.scrollIntoView({
            behavior: reducedMotion ? "instant" : "smooth",
          });
        }
      } else {
        // Reset scrolling when opening another page
        if (lenis) {
          lenis.scrollTo(0, { immediate: true });
        } else {
          window.scrollTo(0, 0);
        }
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key, lenis]);
}
