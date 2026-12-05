export const OPENING_SECONDS = 18;
export const PREVIEW_START_SECONDS = 1.2;
export const PREVIEW_END_SECONDS = 15;
export const SPREAD_SECONDS = 3.6;
export const SPREAD_HOLD_SECONDS = 2.6;
export function pagePreview(elapsed: number, skip: boolean, count: number) {
  const time = Math.max(0, elapsed - PREVIEW_START_SECONDS);
  const index = Math.min(Math.max(0, count - 1), Math.floor(time / SPREAD_SECONDS));
  const turn = index < count - 1 ? Math.max(0, Math.min(1, (time % SPREAD_SECONDS - SPREAD_HOLD_SECONDS) / (SPREAD_SECONDS - SPREAD_HOLD_SECONDS))) : 0;
  return { index, next: Math.min(index + 1, Math.max(0, count - 1)), turn: turn * turn * (3 - 2 * turn), visible: !skip && elapsed < PREVIEW_END_SECONDS };
}
export function openingProgress(elapsed: number, skip: boolean) {
  return skip ? 1 : Math.max(0, Math.min(1, elapsed / OPENING_SECONDS));
}
export function revealProgress(progress: number, start: number) {
  const t = Math.max(0, Math.min(1, (progress - start) / 0.28));
  return 1 - Math.pow(1 - t, 3);
}
