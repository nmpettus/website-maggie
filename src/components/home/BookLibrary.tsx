import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingCart, BookOpen } from "lucide-react";
import { booksData, BookData } from "@/data/bookReviews";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type Cat = "all" | "faith" | "ai" | "holiday";
const TABS: { id: Cat; label: string }[] = [
  { id: "all", label: "All Books" },
  { id: "faith", label: "Bible & Faith" },
  { id: "ai", label: "Maggie's AI Adventures" },
  { id: "holiday", label: "Holiday & History" },
];
const CATEGORY: Record<string, Cat> = {
  "ai-adventures": "ai", "ai-adventures-book2": "ai",
  thanksgiving: "holiday", christmas: "holiday", "independence-day": "holiday", easter: "holiday",
};
const DETAILS: Record<string, string> = {
  "gods-love": "/books/gods-love", creation: "/books/creation", noah: "/books/noahs-ark", jonah: "/books/jonah",
  christmas: "/books/christmas", thanksgiving: "/books/thanksgiving", easter: "/books/easter",
  "independence-day": "/books/independence-day", "ai-adventures": "/books/ai-adventures",
  "ai-adventures-book2": "/books/ai-adventures-book-2", "why-am-i-here": "/books/why-am-i-here",
  gllh: "/books/gods-love-little-hearts",
};
export const bookCategory = (id: string): Cat => CATEGORY[id] ?? "faith";

export default function BookLibrary() {
  const [params, setParams] = useSearchParams();
  const cat = (params.get("books") as Cat) || "all";
  const [open, setOpen] = useState<BookData | null>(null);
  const books = booksData.filter((b) => cat === "all" || bookCategory(b.id) === cat);
  const setCat = (c: Cat) => {
    const next = new URLSearchParams(params);
    c === "all" ? next.delete("books") : next.set("books", c);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <section id="books" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Maggie's Bookshelf</h2>
          <p className="mt-3 text-lg text-muted-foreground">Tap a book to peek inside.</p>
        </div>
        <div role="tablist" className="flex flex-wrap justify-center gap-2 mb-10">
          {TABS.map((t) => (
            <button key={t.id} role="tab" aria-selected={cat === t.id} onClick={() => setCat(t.id)}
              className={`px-5 py-2.5 rounded-full font-bold transition-colors border-2 ${cat === t.id ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border hover:border-primary"}`}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {books.map((b, i) => (
            <motion.button key={b.id} onClick={() => setOpen(b)} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: (i % 4) * 0.06 }} className="group text-left">
              <div className="book-tilt relative rounded-r-xl rounded-l-sm overflow-hidden bg-card shadow-lg border-l-8 border-foreground/20">
                <img src={b.coverImage} alt={b.title} loading="lazy" className="w-full aspect-square object-cover" />
                {b.isNew && <span className="absolute top-2 right-2 rounded-full bg-accent text-accent-foreground text-xs font-extrabold px-3 py-1">New</span>}
                {b.comingSoon && <span className="absolute top-2 right-2 rounded-full bg-secondary text-secondary-foreground text-xs font-extrabold px-3 py-1">Coming Soon</span>}
              </div>
              <h3 className="mt-3 font-bold text-foreground leading-snug line-clamp-2 group-hover:text-primary">{b.title}</h3>
            </motion.button>
          ))}
        </div>
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl">
          {open && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-foreground">{open.title}</DialogTitle>
                <DialogDescription className="sr-only">Book details</DialogDescription>
              </DialogHeader>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <img src={open.coverImage} alt={open.title} className="w-full rounded-2xl shadow-md" />
                  {open.samplePages?.[0] && (
                    <img src={open.samplePages[0].src} alt={open.samplePages[0].alt} loading="lazy" className="w-full rounded-xl border border-border" />
                  )}
                </div>
                <div className="space-y-4">
                  <p className="text-foreground leading-relaxed">{open.description}</p>
                  <div className="flex flex-col gap-3">
                    {open.amazonLink && (
                      <Button asChild className="rounded-full h-12 font-bold bg-[hsl(32_100%_50%)] text-foreground hover:opacity-90">
                        <a href={open.amazonLink} target="_blank" rel="noopener noreferrer"><ShoppingCart className="mr-2 h-4 w-4" /> Buy on Amazon</a>
                      </Button>
                    )}
                    {open.appleBooksLink && (
                      <Button asChild variant="outline" className="rounded-full h-12 font-bold">
                        <a href={open.appleBooksLink} target="_blank" rel="noopener noreferrer">Apple Books</a>
                      </Button>
                    )}
                    {DETAILS[open.id] && (
                      <Button asChild variant="outline" className="rounded-full h-12 font-bold border-2 border-primary text-primary">
                        <Link to={DETAILS[open.id]}><BookOpen className="mr-2 h-4 w-4" /> View Details</Link>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
