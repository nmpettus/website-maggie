// Keep fractional pixels across frames so high-refresh displays do not round
// small scroll increments down to zero.
export function advanceShelf(position: number, elapsedMs: number, loopWidth: number): number {
  if (loopWidth <= 0) return position;
  return (position + Math.min(Math.max(elapsedMs, 0), 50) * 0.065) % loopWidth;
}