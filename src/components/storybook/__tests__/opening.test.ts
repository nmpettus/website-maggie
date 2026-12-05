import { describe, expect, it } from 'vitest';
import { OPENING_SECONDS, openingProgress, revealProgress, pagePreview } from '../opening';
import { previewSpreads } from '../previewPages';
describe('storybook opening', () => {
  it('finishes the extended entrance in eighteen seconds', () => {
    expect(OPENING_SECONDS).toBe(18);
    expect(openingProgress(0, false)).toBe(0);
    expect(openingProgress(9, false)).toBe(0.5);
    expect(openingProgress(18, false)).toBe(1);
  });
  it('skip immediately reveals the finished book', () => {
    expect(openingProgress(0, true)).toBe(1);
    expect(revealProgress(openingProgress(0, true), 0.4)).toBe(1);
  });
  it('shows actual interior samples from four different books', () => {
    expect(previewSpreads.map(spread => spread.id)).toEqual(['creation', 'noah', 'jonah', 'ai-adventures-book2']);
    expect(previewSpreads.map(spread => [spread.left.pageNumber, spread.right.pageNumber])).toEqual([[4, 5], [4, 5], [4, 5], [6, 7]]);
  });
  it('holds each spread, turns sequentially, then reveals the finale', () => {
    expect(pagePreview(2, false, 4)).toMatchObject({ index: 0, turn: 0, visible: true });
    expect(pagePreview(4.3, false, 4).turn).toBeCloseTo(0.5);
    expect([2, 5, 9, 13].map(time => pagePreview(time, false, 4).index)).toEqual([0, 1, 2, 3]);
    expect(pagePreview(15, false, 4).visible).toBe(false);
    expect(pagePreview(2, true, 4).visible).toBe(false);
  });
});
