import { describe, expect, it } from 'vitest';
import { OPENING_SECONDS, openingProgress, revealProgress, pagePreview, choreography } from '../opening';
import { previewSpreads } from '../previewPages';
describe('storybook opening', () => {
 it('plays the complete twenty-four second show', () => {
  expect(OPENING_SECONDS).toBe(24); expect(openingProgress(0,false)).toBe(0); expect(openingProgress(12,false)).toBe(.5); expect(choreography(23,false).done).toBe(false); expect(choreography(24,false).done).toBe(true);
 });
 it('skip immediately reveals the settled finale', () => {
  expect(choreography(0,true)).toMatchObject({fly:1,open:1,finale:1,settle:1,done:true}); expect(revealProgress(openingProgress(0,true),.4)).toBe(1);
 });
 it('previews public interiors from four books', () => {
  expect(previewSpreads.map(s=>s.id)).toEqual(['creation','noah','jonah','ai-adventures-book2']); expect(previewSpreads.map(s=>[s.left.pageNumber,s.right.pageNumber])).toEqual([[4,5],[4,5],[4,5],[6,7]]);
 });
 it('opens before showing pages, holds then turns, and ends with covers', () => {
  expect(pagePreview(1,false,4).visible).toBe(false); expect(pagePreview(4,false,4)).toMatchObject({index:0,turn:0,visible:true}); expect(pagePreview(6.5,false,4).turn).toBeCloseTo(.5);
  expect([4,8,12,16].map(t=>pagePreview(t,false,4).index)).toEqual([0,1,2,3]); expect(pagePreview(19,false,4).visible).toBe(false); expect(pagePreview(5,true,4).visible).toBe(false);
 });
 it('reveals a separate rising scene for each spread', () => {
  expect([5,9,13,17].map(t=>choreography(t,false).scene)).toEqual([0,1,2,3]); expect(choreography(5,false).sceneRise).toBe(1);
 });
});
