import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";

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

  useEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const seen = new WeakSet<Element>();
    const animations = new Set<Animation>();
    let disposed = false;
    let revert = () => {};

    const updateProgress = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const value = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${value})`;
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          if (media.matches) continue;
          const element = entry.target as HTMLElement;
          const siblings = element.parentElement ? Array.from(element.parentElement.children) : [];
          const delay = Math.min(3, Math.max(0, siblings.indexOf(element))) * 85;
          const animation = element.animate(
            [
              { opacity: 0.45, transform: "translateY(32px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 760, delay, easing: "cubic-bezier(.16,1,.3,1)" },
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>(REVEALS).forEach((element) => {
        if (seen.has(element)) return;
        seen.add(element);
        element.dataset["scrollReveal"] = "true";
        observer.observe(element);
      });
      updateProgress();
    };
    const mutations = new MutationObserver(scan);
    mutations.observe(main, { childList: true, subtree: true });
    const stopMotion = () => {
      if (media.matches) {
        animations.forEach((animation) => animation.cancel());
        animations.clear();
      }
    };
    scan();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    media.addEventListener("change", stopMotion);

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, s]) => {
      if (disposed) return;
      g.gsap.registerPlugin(s.ScrollTrigger);
      const match = g.gsap.matchMedia();
      match.add("(prefers-reduced-motion: no-preference)", () => {
        document
          .querySelectorAll<HTMLElement>(".scan-visual, .garage-banner .preview-car > img")
          .forEach((element) => {
            g.gsap.fromTo(
              element,
              { y: 22 },
              {
                y: -22,
                ease: "none",
                scrollTrigger: {
                  trigger: element.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              },
            );
          });
        document
          .querySelectorAll<HTMLElement>(".section-label > span:first-child")
          .forEach((element) => {
            g.gsap.fromTo(
              element,
              { scaleX: 0.2, transformOrigin: "left" },
              {
                scaleX: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: element.parentElement,
                  start: "top 95%",
                  end: "top 60%",
                  scrub: 0.5,
                },
              },
            );
          });
      });
      revert = () => match.revert();
    });

    return () => {
      disposed = true;
      observer.disconnect();
      mutations.disconnect();
      animations.forEach((animation) => animation.cancel());
      revert();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      media.removeEventListener("change", stopMotion);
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
