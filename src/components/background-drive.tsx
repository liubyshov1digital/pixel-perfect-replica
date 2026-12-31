import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { ClientOnly, useRouterState } from "@tanstack/react-router";
import { drivePose, type DrivePose } from "@/lib/drive-path";

const CarStage = lazy(() => import("@/components/car-stage"));

const PARKED: DrivePose = {
  x: -9999,
  y: -9999,
  length: 1,
  heading: -1,
  turn: 0,
  opacity: 0,
  blend: 0,
};

/**
 * One decorative 3D car for the home page: parked in the hero, then driving through the
 * blocks below it behind their content. It never receives pointer or keyboard input.
 */
function HomeDrive() {
  const hero = useRef<HTMLElement | null>(null);
  const sections = useRef<HTMLElement[]>([]);
  const [still, setStill] = useState<boolean | null>(null);

  useEffect(() => {
    hero.current = document.querySelector<HTMLElement>("main .hero-car");
    const found = Array.from(document.querySelectorAll<HTMLElement>("main > section:not(.hero)"));
    found.forEach((section) => section.classList.add("background-drive-host"));
    sections.current = found;
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    return () => {
      found.forEach((section) => section.classList.remove("background-drive-host"));
    };
  }, []);

  const getPose = useCallback((): DrivePose => {
    if (sections.current.length === 0) return PARKED;
    const slot = hero.current?.getBoundingClientRect();
    return drivePose({
      width: window.innerWidth,
      height: window.innerHeight,
      scrollY: window.scrollY,
      hero: slot
        ? { left: slot.left, top: slot.top, width: slot.width, height: slot.height }
        : null,
      sections: sections.current.map((section) => {
        const rect = section.getBoundingClientRect();
        return { top: rect.top, bottom: rect.bottom };
      }),
      still: still === true,
    });
  }, [still]);

  if (still === null) return null;
  return (
    <Suspense fallback={null}>
      <CarStage getPose={getPose} still={still} />
    </Suspense>
  );
}

export function BackgroundDrive() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  if (pathname !== "/") return null;
  return (
    <ClientOnly fallback={null}>
      <HomeDrive />
    </ClientOnly>
  );
}
