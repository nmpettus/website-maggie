import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { booksData } from '@/data/bookReviews';
import { bookRoutes, shelfOrder, shelfTitles } from '@/components/storybook/content';

// The landing-page shelf shows uncropped covers and titles only; every book's
// own page carries its description, sample pages and purchase links.
const shelfBooks = shelfOrder.flatMap(id => booksData.filter(b => b.id === id && bookRoutes[b.id]));

export default function BookShelf() {
  const rail = useRef<HTMLDivElement>(null);

  const nudge = (direction: number) => {
    const node = rail.current;
    if (!node) return;
    node.scrollBy({ left: direction * Math.max(220, node.clientWidth * 0.75), behavior: 'smooth' });
  };

  return (
    <section id="books" className="py-12 md:py-16 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-8">
          <p className="storybook-eyebrow">Maggie's Bookshelf</p>
          <h2 className="text-3xl md:text-4xl mt-2">Your next favorite story.</h2>
          <p className="text-muted-foreground mt-3">
            Choose a cover to see the full story, sample pages and where to buy it.
          </p>
        </div>

        <div className="relative">
          <div className="book-shelf-niche">
            <div ref={rail} className="book-shelf-rail">
              {shelfBooks.map(book => {
                const title = shelfTitles[book.id] ?? book.title;
                return (
                  <Link key={book.id} to={bookRoutes[book.id]} className="book-shelf-item" aria-label={`See ${title}`}>
                    {book.isNew && <Badge className="book-shelf-new">New</Badge>}
                    <img
                      loading="lazy"
                      src={book.coverImage}
                      alt={`${book.title} book cover`}
                      className="book-shelf-cover"
                    />
                    <span className="book-shelf-title">{title}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <Button
            variant="paper"
            size="icon"
            className="book-shelf-arrow book-shelf-arrow-left"
            onClick={() => nudge(-1)}
            aria-label="Scroll the bookshelf to the left"
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="paper"
            size="icon"
            className="book-shelf-arrow book-shelf-arrow-right"
            onClick={() => nudge(1)}
            aria-label="Scroll the bookshelf to the right"
          >
            <ChevronRight />
          </Button>
        </div>

        <div className="text-center mt-10">
          <Button asChild variant="storybook" size="lg">
            <Link to="/books">
              Explore the whole bookshelf
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
