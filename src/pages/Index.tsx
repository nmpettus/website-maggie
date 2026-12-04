import React from "react";
import Navigation from "@/components/Navigation";
import Hero3D from "@/components/home/Hero3D";
import AnnouncementBar from "@/components/home/AnnouncementBar";
import BookLibrary from "@/components/home/BookLibrary";
import Characters from "@/components/home/Characters";
import FreeZone from "@/components/home/FreeZone";
import Activities from "@/components/sections/Activities";
import NewsLetter from "@/components/sections/NewsLetter";
import Footer from "@/components/sections/Footer";
import BackToTopButton from "@/components/BackToTopButton";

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
      <AnnouncementBar />
      <Navigation />
      <Hero3D />
      <BookLibrary />
      <Characters />
      <FreeZone />
      <Activities />
      <NewsLetter />
      <Footer />

      <BackToTopButton />
    </>
  );
};

export default Index;
