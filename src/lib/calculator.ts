/** Concept only: fixed illustrative costs, not statutory customs calculation. */
export function estimateTurnkey(lotPrice: number): number {
  return Math.max(0, Number.isFinite(lotPrice) ? lotPrice : 0) + 6500;
}
