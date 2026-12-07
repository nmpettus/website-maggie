export const OPENING_SECONDS = 24;
export const PREVIEW_START_SECONDS = 3;
export const PREVIEW_END_SECONDS = 19;
export const SPREAD_SECONDS = 4;
export const SPREAD_HOLD_SECONDS = 3;
const clamp = (n: number) => Math.max(0, Math.min(1, n));
export const smooth = (n: number) => { const t=clamp(n); return t*t*(3-2*t); };
export function pagePreview(elapsed: number, skip: boolean, count: number) {
  const time = Math.max(0, elapsed - PREVIEW_START_SECONDS);
  const index = Math.min(Math.max(0, count - 1), Math.floor(time / SPREAD_SECONDS));
  const turn = index < count - 1 ? clamp((time % SPREAD_SECONDS - SPREAD_HOLD_SECONDS) / (SPREAD_SECONDS - SPREAD_HOLD_SECONDS)) : 0;
  return { index, next: Math.min(index + 1, Math.max(0, count - 1)), turn: smooth(turn), visible: !skip && elapsed >= PREVIEW_START_SECONDS && elapsed < PREVIEW_END_SECONDS };
}
export function openingProgress(elapsed: number, skip: boolean) { return skip ? 1 : clamp(elapsed / OPENING_SECONDS); }
export function revealProgress(progress: number, start: number) { return 1 - Math.pow(1 - clamp((progress-start)/0.28), 3); }
export function choreography(elapsed: number, skip: boolean) {
  const t=skip?OPENING_SECONDS:elapsed;
  return { fly:smooth(t/2), open:smooth((t-1.5)/1.5), finale:smooth((t-19)/3), settle:smooth((t-22)/2), burst:Math.max(0,1-Math.abs(t-3)/0.8), scene:Math.min(3,Math.max(0,Math.floor((t-3)/4))), sceneRise:skip?0:Math.sin(Math.PI*clamp(((t-3)%4)/4)), done:t>=OPENING_SECONDS };
}
