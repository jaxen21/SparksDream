/**
 * Checks whether two time intervals overlap
 * Rule: [startA, endA) overlaps [startB, endB)
 */
export function intervalsOverlap(
  startA: number,
  endA: number,
  startB: number,
  endB: number,
): boolean {
  return startA < endB && startB < endA;
}
