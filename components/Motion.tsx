"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Adds scroll-based motion to any element carrying a data attribute:
 *   data-hero-line   — headline line rises in on load
 *   data-reveal      — fades and rises into view
 *   data-stagger     — its children reveal one after another
 *   data-parallax    — drifts slightly as the page scrolls (desktop)
 * Respects prefers-reduced-motion: content is shown without movement.
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const lines = document.querySelectorAll("[data-hero-line] .line > span");
      if (lines.length) {
        gsap.from(lines, {
          yPercent: 110,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.12,
          delay: 0.1,
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 32,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.from(group.children, {
          opacity: 0,
          y: 40,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        });
      });

      const art = document.querySelector<HTMLElement>("[data-parallax]");
      if (art && window.matchMedia("(min-width: 1000px)").matches) {
        gsap.to(art, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: art,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    });

    // Positions change after navigation, so refresh triggers for the new page.
    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [pathname]);

  return null;
}
