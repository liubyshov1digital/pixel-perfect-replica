import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { initInk } from "@/lib/button-ink";

const REVEALS = [
  ".section-label",
  ".section-heading",
  ".page-intro > *",
  ".scan-copy",
  ".calculator-section > :first-child",
  ".calculator-card",
  ".journey-step",
  ".service-card",
  ".car-card",
  ".garage-banner > *",
  ".faq-section > div:first-child > h2",
  ".faq-item",
  ".closing-cta > *",
  ".garage-title",
  ".garage-preview",
  ".dashboard-panel",
  ".timeline-row",
  ".garage-signin",
  ".footer > *",
].join(",");

/** Decorative motion only: content is never hidden or held behind a scroll gate. */
export function ScrollMotion() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => initInk(), [pathname]);

  useEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;
    let disposed = false;
    let revert = () => {};
    let frame = 0;

    const updateProgress = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const value = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${value})`;
    };
    const scheduleProgress = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        updateProgress();
      });
    };
    const mutations = new MutationObserver(scheduleProgress);
    mutations.observe(main, { childList: true, subtree: true });
    updateProgress();
    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", scheduleProgress);

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, s]) => {
      if (disposed) return;
      g.gsap.registerPlugin(s.ScrollTrigger);
      const match = g.gsap.matchMedia();
      match.add("(prefers-reduced-motion: no-preference)", () => {
        document.querySelectorAll<HTMLElement>(REVEALS).forEach((element) => {
          // Never pull content that is already on screen backwards on hydration.
          if (element.getBoundingClientRect().top < window.innerHeight) return;
          // A nested reveal would double the movement of its parent's contents.
          if (element.parentElement?.closest(REVEALS)) return;
          element.dataset["scrollReveal"] = "true";
          g.gsap.fromTo(element, { opacity: 0.8, y: 12 }, {
            opacity: 1, y: 0, ease: "none",
            scrollTrigger: {
              trigger: element, start: "top bottom", end: "top 78%", scrub: true,
            },
          });
        });
        document
          .querySelectorAll<HTMLElement>(".scan-visual, .garage-banner .preview-car > img")
          .forEach((element) => {
            g.gsap.fromTo(
              element,
              { y: 0 },
              {
                y: -16,
                ease: "none",
                scrollTrigger: {
                  trigger: element.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });
        document
          .querySelectorAll<HTMLElement>(".section-label > span:first-child")
          .forEach((element) => {
            g.gsap.fromTo(
              element,
              { scaleX: 1, transformOrigin: "left" },
              {
                scaleX: 1.12,
                ease: "none",
                scrollTrigger: {
                  trigger: element.parentElement,
                  start: "top 95%",
                  end: "top 60%",
                  scrub: true,
                },
              },
            );
          });
      });
      revert = () => match.revert();
    });

    return () => {
      disposed = true;
      mutations.disconnect();
      cancelAnimationFrame(frame);
      revert();
      window.removeEventListener("scroll", scheduleProgress);
      window.removeEventListener("resize", scheduleProgress);
    };
  }, [pathname]);

  return (
    <div
      className="scroll-progress"
      ref={progress}
      aria-hidden="true"
      data-testid="scroll-progress"
    />
  );
}
