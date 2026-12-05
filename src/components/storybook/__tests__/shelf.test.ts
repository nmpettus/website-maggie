import { describe, expect, it } from 'vitest';
import { booksData } from '@/data/bookReviews';
import { bookRoutes, shelfOrder } from '../content';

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