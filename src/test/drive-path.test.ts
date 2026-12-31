import { describe, expect, it } from "vitest";
import { bmwReveal, directionForBlock, drivePose } from "@/lib/drive-path";

const hero = { left: 600, top: 200, width: 600, height: 340 };

describe("3D car route on the home page", () => {
  it("starts with the original BMW and reveals the 3D BMW on scroll", () => {
    expect(bmwReveal(0, false)).toBe(0);
    expect(bmwReveal(0.275, false)).toBeCloseTo(0.5);
    expect(bmwReveal(0.55, false)).toBe(1);
    expect(bmwReveal(1, false)).toBe(1);
  });

  it("keeps the BMW photograph still for reduced motion", () => {
    expect(bmwReveal(1, true)).toBe(0);
  });
  it("drives left to right in the second block and back in the third, alternating", () => {
    expect(directionForBlock(0)).toBe("left-to-right");
    expect(directionForBlock(1)).toBe("right-to-left");
    expect(directionForBlock(2)).toBe("left-to-right");
    expect(directionForBlock(5)).toBe("right-to-left");
  });

  it("moves right through the second block and left through the third", () => {
    const at = (offset: number) =>
      drivePose({
        width: 1200,
        height: 800,
        scrollY: 2000 + offset,
        hero: null,
        sections: [
          { top: 400 - offset, bottom: 1400 - offset },
          { top: 1400 - offset, bottom: 2400 - offset },
        ],
      });
    expect(at(300).x).toBeGreaterThan(at(100).x);
    expect(at(300).heading).toBe(1);
    expect(at(1500).x).toBeLessThan(at(1200).x);
    expect(at(1500).heading).toBe(-1);
  });

  it("rests in the hero at the top of the page and stays there with reduced motion", () => {
    const sections = [{ top: 900, bottom: 1900 }];
    const top = drivePose({ width: 1200, height: 800, scrollY: 0, hero, sections });
    expect(top.blend).toBe(0);
    expect(top.opacity).toBe(1);
    const still = drivePose({
      width: 1200,
      height: 800,
      scrollY: 700,
      hero: { ...hero, top: -500 },
      sections: [{ top: 200, bottom: 1200 }],
      still: true,
    });
    expect(still.blend).toBe(0);
    expect(still.y).toBeLessThan(0);
  });
});
