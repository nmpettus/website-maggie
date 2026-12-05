import { describe, expect, it } from 'vitest';
import { OPENING_SECONDS, openingProgress, revealProgress } from '../opening';
describe('storybook opening', () => {
  it('finishes the short entrance in five seconds', () => {
    expect(OPENING_SECONDS).toBe(5);
    expect(openingProgress(0, false)).toBe(0);
    expect(openingProgress(2.5, false)).toBe(0.5);
    expect(openingProgress(5, false)).toBe(1);
  });
  it('skip immediately reveals the finished book', () => {
    expect(openingProgress(0, true)).toBe(1);
    expect(revealProgress(openingProgress(0, true), 0.4)).toBe(1);
  });
});
