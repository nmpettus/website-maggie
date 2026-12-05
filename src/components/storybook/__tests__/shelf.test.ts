import { describe, expect, it } from 'vitest';
import { booksData } from '@/data/bookReviews';
import { bookRoutes, shelfOrder } from '../content';
import { advanceShelf } from '../shelfMotion';

describe('home bookshelf catalog', () => {
  it('includes every public book exactly once in the shelf ordering', () => {
    expect(shelfOrder).toHaveLength(14);
    expect(new Set(shelfOrder).size).toBe(14);
    expect([...shelfOrder].sort()).toEqual(booksData.map(book => book.id).sort());
  });
  it('keeps a detail destination for every book except the external Bible Heroes story', () => {
    for (const book of booksData.filter(book => book.id !== 'bible-heroes')) {
      expect(bookRoutes[book.id]).toMatch(/^\/books\/.+/);
    }
  });
});

describe('continuous shelf motion', () => {
  it('keeps moving at high refresh rates without losing fractional pixels', () => {
    let position = 0;
    for (let frame = 0; frame < 120; frame++) position = advanceShelf(position, 1000 / 120, 3000);
    expect(position).toBeCloseTo(65);
  });
  it('loops smoothly from the end back to the matching first cover', () => {
    expect(advanceShelf(2999, 40, 3000)).toBeCloseTo(1.6);
  });
});