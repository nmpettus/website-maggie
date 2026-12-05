import { booksData } from '@/data/bookReviews';

// Public samples only: never fetch members-only pages for the home animation.
export const previewSpreads = [
  { id: 'creation', pages: [4, 5] },
  { id: 'noah', pages: [4, 5] },
  { id: 'jonah', pages: [4, 5] },
  { id: 'ai-adventures-book2', pages: [6, 7] },
].flatMap(({ id, pages }) => {
  const book = booksData.find(item => item.id === id);
  const left = book?.samplePages?.find(page => page.pageNumber === pages[0]);
  const right = book?.samplePages?.find(page => page.pageNumber === pages[1]);
  return book && left && right ? [{ id, title: book.title, left, right }] : [];
});