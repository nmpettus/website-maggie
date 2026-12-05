import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import BookShelf from "@/components/storybook/BookShelf";
import NewsLetter from "@/components/sections/NewsLetter";
import Footer from "@/components/sections/Footer";
import BackToTopButton from "@/components/BackToTopButton";
import CharacterStrip from "@/components/storybook/CharacterStrip";
import bookReviews from "@/data/bookReviews";
import { BookOpen, Heart, School } from "lucide-react";

import { useSEO } from "@/hooks/useSEO";
import { homeSEOData } from "@/data/seoData";

const Index = () => {
  useSEO({
    ...homeSEOData,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Maggie's Bible Adventures",
      "url": window.location.origin,
      "description": homeSEOData.description,
      "author": {
        "@type": "Person",
        "name": "Maggie",
        "description": "A lovable dog who shares Bible stories and adventures with children"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Maggie's Bible Adventures"
      }
    }
  });

  return (
    <>
      <Navigation />
      <main>
      <Hero />
      <div className="container px-6 py-6 flex flex-wrap justify-center gap-x-12 gap-y-4 text-sm text-secondary font-bold border-b border-border">
        <span className="flex gap-2 items-center"><Heart className="h-4 w-4"/>Bedtime & family devotions</span><span className="flex gap-2 items-center"><BookOpen className="h-4 w-4"/>Bible stories for little hearts</span><span className="flex gap-2 items-center"><School className="h-4 w-4"/>Sunday school & homeschool</span>
      </div>
      <BookShelf />
      <CharacterStrip />
      <section className="container px-6 py-16"><p className="storybook-eyebrow text-center">From our readers</p><h2 className="text-3xl md:text-4xl text-center mt-3 mb-10">Stories they ask for again.</h2><div className="grid md:grid-cols-3 gap-6">{[bookReviews.creation[0],bookReviews.noah[0],bookReviews.jonah[2]].map((r,i)=><figure className="bg-card rounded-2xl border p-6 shadow-elegant" key={i}><blockquote className="text-muted-foreground leading-relaxed">“{r.content}”</blockquote><figcaption className="mt-5 font-bold text-secondary">{r.author}<span className="block text-xs mt-1 font-normal text-muted-foreground">{r.title}</span></figcaption></figure>)}</div></section>
      <NewsLetter />
      </main>
      <Footer />
      
      <BackToTopButton />
    </>
  );
};

export default Index;
