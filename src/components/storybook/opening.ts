export const OPENING_SECONDS = 5;
export function openingProgress(elapsed: number, skip: boolean) {
  return skip ? 1 : Math.max(0, Math.min(1, elapsed / OPENING_SECONDS));
}
export function revealProgress(progress: number, start: number) {
  const t = Math.max(0, Math.min(1, (progress - start) / 0.28));
  return 1 - Math.pow(1 - t, 3);
}
