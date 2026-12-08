import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Gift } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { booksData } from '@/data/bookReviews';
import { bookRoutes, shelfOrder, shelfTitles } from '@/components/storybook/content';
import { advanceShelf } from './shelfMotion';

// The landing-page shelf shows uncropped covers and titles only; every book's
// own page carries its description, sample pages and purchase links.
const shelfBooks = [...booksData].sort((a, b) => {
  const rank = (id: string) => shelfOrder.includes(id) ? shelfOrder.indexOf(id) : shelfOrder.length;
  return rank(a.id) - rank(b.id);
});

export default function BookShelf() {
  const rail = useRef<HTMLDivElement>(null);
  const group = useRef<HTMLDivElement>(null);
  const interacting = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const node = rail.current;
    const firstGroup = group.current;
    if (!node || !firstGroup) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let previous = 0;
    let position = node.scrollLeft;
    let lastWritten = node.scrollLeft;
    const tick = (time: number) => {
      const width = firstGroup.offsetWidth;
      if (Math.abs(node.scrollLeft - lastWritten) > 1) position = node.scrollLeft;
      if (previous && width && !paused && !interacting.current && !reducedMotion.matches) {
        position = advanceShelf(position, time - previous, width);
        node.scrollLeft = position;
      }
      lastWritten = node.scrollLeft;
      previous = time;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused]);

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
        </div>

        <div className="relative">
          <div className="book-shelf-niche">
            <div ref={rail} className="book-shelf-rail" aria-label="Maggie's books"
              onPointerDown={() => { interacting.current = true; }}
              onPointerUp={() => { interacting.current = false; }}
              onPointerCancel={() => { interacting.current = false; }}
              onPointerLeave={() => { interacting.current = false; }}
              onFocusCapture={event => { interacting.current = event.target.matches(':focus-visible'); }}
              onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) interacting.current = false; }}
            >
              {[0, 1].map(copy => <div key={copy} ref={copy === 0 ? group : undefined} className="book-shelf-group" aria-hidden={copy === 1 ? true : undefined}>
              {shelfBooks.map(book => {
                const title = shelfTitles[book.id] ?? book.title;
                const cover = <>
                  {book.isNew && <Badge className="book-shelf-new">New</Badge>}
                  <img loading="eager" src={book.coverImage} alt={`${book.title} book cover`} className="book-shelf-cover" />
                  <span className="book-shelf-title">{title}</span>
                </>;
                if (book.id === 'bible-heroes') return <a key={book.id} href="https://booksbymaggie.com/heroes" target="_blank" rel="noopener noreferrer" className="book-shelf-item" aria-label={`See ${title}`} tabIndex={copy === 1 ? -1 : undefined}>{cover}</a>;
                return (
                  <Link key={book.id} to={bookRoutes[book.id] ?? '/books'} className="book-shelf-item" aria-label={`See ${title}`} tabIndex={copy === 1 ? -1 : undefined}>
                    {cover}
                  </Link>
                );
              })}
              </div>)}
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
          <Button variant="paper" size="icon" className="mr-3" onClick={() => setPaused(value => !value)} aria-label={paused ? 'Resume bookshelf scrolling' : 'Pause bookshelf scrolling'} title={paused ? 'Resume bookshelf scrolling' : 'Pause bookshelf scrolling'}>
            {paused ? <Play /> : <Pause />}
          </Button>
          <Button asChild variant="storybook" size="lg">
            <Link to="/books">
              Explore the whole bookshelf
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="paper" size="lg" className="mt-3 sm:mt-0 sm:ml-3">
            <Link to="/giveaway"><Gift /> Win a Maggie book</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
