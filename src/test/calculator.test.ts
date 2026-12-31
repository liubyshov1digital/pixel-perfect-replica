import { describe, it, expect } from "vitest";
import { estimateTurnkey } from "@/lib/calculator";
describe("illustrative turnkey estimate", () => {
  it("shows the brief example $12,400 -> $18,900", () =>
    expect(estimateTurnkey(12400)).toBe(18900));
  it("never subtracts costs for negative lot prices", () =>
    expect(estimateTurnkey(-100)).toBe(6500));
});
