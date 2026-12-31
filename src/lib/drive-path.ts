/** Scroll-driven route of the 3D car on the home page. Pure maths, no DOM or three.js. */

export type Span = { top: number; bottom: number };
export type Box = { left: number; top: number; width: number; height: number };

export type DriveInput = {
  /** Viewport size in CSS pixels. */
  width: number;
  height: number;
  scrollY: number;
  /** Viewport rectangle of the hero slot the car rests in, when the page has one. */
  hero: Box | null;
  /** Viewport spans of the blocks after the hero, in page order. */
  sections: Span[];
  /** Reduced motion: the car stays parked in the hero slot. */
  still?: boolean;
};

export type DrivePose = {
  /** Car centre in viewport pixels. */
  x: number;
  y: number;
  /** Car length in pixels. */
  length: number;
  /** 1 drives to the right, -1 to the left. */
  heading: 1 | -1;
  /** How far the nose is turned toward the viewer, in radians. */
  turn: number;
  opacity: number;
  /** 0 parked in the hero, 1 driving through the blocks. */
  blend: number;
};

export const HERO_TURN = 0.62;
export const DRIVE_TURN = 0.3;
export const DRIVE_OPACITY = 0.42;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const lerp = (from: number, to: number, t: number) => from + (to - from) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

/** Keep the original BMW at rest; reveal the real BMW during the first scroll departure. */
export function bmwReveal(blend: number, still: boolean): number {
  return still ? 0 : smooth(clamp01(blend / 0.55));
}

/** The second block of the page (index 0 here) runs left to right, the next one back, and so on. */
export function directionForBlock(index: number): "left-to-right" | "right-to-left" {
  return index % 2 === 0 ? "left-to-right" : "right-to-left";
}

function heroPose(hero: Box, width: number): DrivePose {
  const length = Math.min(hero.width * 0.78, width * 0.9);
  const centre = hero.left + hero.width * 0.5;
  return {
    x: Math.min(width - length * 0.52, Math.max(length * 0.52, centre)),
    y: hero.top + hero.height * 0.56,
    length,
    heading: -1,
    turn: HERO_TURN,
    opacity: 1,
    blend: 0,
  };
}

function blockPose(input: DriveInput): DrivePose {
  const { width, height, sections } = input;
  const length = Math.min(520, Math.max(230, width * 0.34));
  const left = length * 0.42;
  const right = width - length * 0.42;
  const line = height * 0.5;
  let index = sections.findIndex((span) => line < span.bottom);
  if (index === -1) index = sections.length - 1;
  const span = sections[index];
  const progress = span ? clamp01((line - span.top) / Math.max(1, span.bottom - span.top)) : 0;
  const forward = directionForBlock(Math.max(0, index)) === "left-to-right";
  return {
    x: lerp(left, right, forward ? progress : 1 - progress),
    y: height * 0.76,
    length,
    heading: forward ? 1 : -1,
    turn: DRIVE_TURN,
    opacity: DRIVE_OPACITY,
    blend: 1,
  };
}

export function drivePose(input: DriveInput): DrivePose {
  const driving = blockPose(input);
  if (!input.hero) return driving;
  const parked = heroPose(input.hero, input.width);
  if (input.still) return parked;
  const first = input.sections[0];
  if (!first) return parked;
  const travel = Math.max(1, first.top + input.scrollY - input.height * 0.5);
  const blend = clamp01(input.scrollY / travel);
  const eased = smooth(blend);
  return {
    x: lerp(parked.x, driving.x, eased),
    y: lerp(parked.y, driving.y, eased),
    length: lerp(parked.length, driving.length, eased),
    heading: blend < 0.92 ? -1 : driving.heading,
    turn: lerp(parked.turn, driving.turn, eased),
    opacity: lerp(parked.opacity, driving.opacity, eased),
    blend,
  };
}
