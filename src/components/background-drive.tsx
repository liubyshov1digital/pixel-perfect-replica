import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouterState } from "@tanstack/react-router";
import hero from "@/assets/luve-hero.asset.json";

/** A decorative, scroll-driven layer. It never receives pointer or keyboard input. */
function SectionDrive({ host, index }: { host: HTMLElement; index: number }) {
  const vehicle = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const forward = index % 2 === 0;
  useEffect(() => {
    let cancelled = false;
    let dispose = () => {};
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) {
      setReady(true);
      return;
    }
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, s]) => {
      if (cancelled || !vehicle.current) return;
      g.gsap.registerPlugin(s.ScrollTrigger);
      const context = g.gsap.context(() => {
        const distance = () => Math.max(0, host.clientWidth * 0.6);
        g.gsap.fromTo(
          vehicle.current,
          { x: () => (forward ? -host.clientWidth * 0.2 : distance()), rotation: forward ? -2 : 2 },
          {
            x: () => (forward ? distance() : -host.clientWidth * 0.2),
            rotation: forward ? 2 : -2,
            ease: "none",
            scrollTrigger: {
              trigger: host,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }, host);
      dispose = () => context.revert();
      setReady(true);
    });
    return () => {
      cancelled = true;
      dispose();
    };
  }, [host, forward]);
  return createPortal(
    <div
      className="background-drive"
      aria-hidden="true"
      data-testid={`background-drive-${index}`}
      data-direction={forward ? "left-to-right" : "right-to-left"}
      data-drive-ready={ready}
    >
      <div className="background-vehicle" ref={vehicle}>
        <div className={forward ? "background-car-facing-right" : "background-car-facing-left"}>
          <img src={hero.url} alt="" width={1792} height={1008} loading="lazy" />
        </div>
        <div className="background-road-glow" />
      </div>
    </div>,
    host,
  );
}

export function BackgroundDrive() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [hosts, setHosts] = useState<HTMLElement[]>([]);
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main > section:not(.hero), main > .page-intro, main .service-card, main > .garage-main",
      ),
    );
    sections.forEach((section) => section.classList.add("background-drive-host"));
    setHosts(sections);
    return () => {
      sections.forEach((section) => section.classList.remove("background-drive-host"));
    };
  }, [pathname]);
  return (
    <>
      {hosts
        .filter((host) => host.isConnected)
        .map((host, index) => (
          <SectionDrive key={`${pathname}-${index}`} host={host} index={index} />
        ))}
    </>
  );
}
