import React, { useState } from "react";
import BookCard from "@/components/books/BookCard";
import BookGiveaway from "@/components/books/BookGiveaway";
import ImageViewer from "@/components/books/ImageViewer";
import BookSampleViewer from "@/components/books/BookSampleViewer";
import ReviewsModal, { Review } from "@/components/ReviewsModal";
import bookReviews, { booksData, SamplePage } from "@/data/bookReviews";
import { BookOpen, Gift, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

// Define language links for each book
const bookLanguageLinks = {
  "gods-love": [
    { language: "English", url: "https://a.co/d/a1KplpW" }
  ],
  creation: [
    { language: "English", url: "https://a.co/d/8DoEE31" },
    { language: "Spanish", url: "https://a.co/d/ccsCmGT" },
    { language: "Italian", url: "https://a.co/d/86irzfP" },
    { language: "Kindle", url: "https://www.amazon.com/Creation-told-Maggie-Beloved-Generation-ebook/dp/B0FRVXFZSX/ref=tmm_kin_swatch_0?_encoding=UTF8&dib_tag=se&dib=eyJ2IjoiMSJ9.BwbJeoyC49WDoBkR4KRx3JVNtDY6MUZIMID_hWhopZtE0_WaTTQw-3DV8w-xCkj7T4QqfvRvDhcV9fDk52e6sdtyogVW1uutZBMaUxVw3fXIBbkZIw3ttbO4BqymQFOtOM9StexQJtUTaG8ysIAjNGzRRQPRUV-27b5ImWNWpGdlmArdDzsBPkHgrUAAtpus.Iyo7h1nvFki8KhttY3go09QquyuIwT8lRxIrtyla2uw&qid=1758454617&sr=8-1" }
  ],
  noah: [
    { language: "English", url: "https://a.co/d/5czEdgO" }
  ],
  jonah: [
    { language: "English", url: "https://a.co/d/1NfnyaE" }
  ]
};

const Books = ({ featured = false }: { featured?: boolean }) => {
  const [selectedBook, setSelectedBook] = useState<string | null>(null);
  const [selectedReviews, setSelectedReviews] = useState<Review[]>([]);
  const [selectedTitle, setSelectedTitle] = useState("");
  const [enlargedImage, setEnlargedImage] = useState<string | null>(null);
  const [selectedSample, setSelectedSample] = useState<{
    bookId: string;
    title: string;
    pages: SamplePage[];
  } | null>(null);

  const handleOpenReviews = (bookId: string, title: string) => {
    setSelectedBook(bookId);
    setSelectedReviews(bookReviews[bookId as keyof typeof bookReviews] || []);
    setSelectedTitle(title);
  };

  const handleCloseReviews = () => {
    setSelectedBook(null);
  };

  const handleImageClick = (imageSrc: string) => {
    setEnlargedImage(imageSrc);
  };

  const handleOpenSample = (bookId: string, title: string) => {
    const book = booksData.find(b => b.id === bookId);
    if (book && book.samplePages) {
      setSelectedSample({
        bookId,
        title,
        pages: book.samplePages
      });
    }
  };

  const handleCloseSample = () => {
    setSelectedSample(null);
  };

  return (
    <section id="books" className="py-12 md:py-16 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <BookOpen className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Our Library</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            {featured ? "Your next favorite story." : "All of Maggie’s books"}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Beautiful Bible stories brought to life through Maggie's heartwarming adventures. 
            Perfect for bedtime reading and family devotions.
          </p>
        </div>
        

        {/* Free Online Library Link */}
        <div className="flex justify-center mb-10">
          <Button asChild variant="paper"><Link to="/online-library">
              <BookOpen className="w-4 h-4" />
              Read Free Books Online
              <ArrowRight className="w-4 h-4" />
          </Link></Button>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {(featured ? ["gnlh", "gllh", "why-am-i-here", "creation", "noah", "jonah", "gods-love", "ai-adventures-book2"].flatMap(id => booksData.filter(b => b.id === id)) : booksData.filter(book => !book.isFree)).map(book => (
            <BookCard
              key={book.id}
              coverImage={book.coverImage}
              title={book.title}
              languages={book.languages}
              languageLinks={book.id === "gods-love" ? bookLanguageLinks["gods-love"] :
                            book.id === "creation" ? bookLanguageLinks.creation : 
                            book.id === "noah" ? bookLanguageLinks.noah : 
                            book.id === "jonah" ? bookLanguageLinks.jonah : undefined}
              description={book.description}
              reviewCount={book.reviewCount}
              amazonLink={book.amazonLink}
              kindleLink={book.kindleLink}
              appleBooksLink={book.appleBooksLink}
              bookId={book.id}
              isNew={book.isNew}
              comingSoon={book.comingSoon}
              isFree={book.isFree}
              pdfDownloadUrl={book.pdfDownloadUrl}
              samplePages={book.samplePages}
              onOpenReviews={handleOpenReviews}
              onImageClick={handleImageClick}
              onOpenSample={handleOpenSample}
              compact={featured}
            />
          ))}
        </div>
        
        {/* Image Viewer component */}
        <ImageViewer 
          enlargedImage={enlargedImage}
          onClose={() => setEnlargedImage(null)}
        />
        
        {/* Sample Viewer component */}
        {selectedSample && (
          <BookSampleViewer
            isOpen={!!selectedSample}
            onClose={handleCloseSample}
            bookTitle={selectedSample.title}
            samplePages={selectedSample.pages}
          />
        )}
        
        {/* Reviews Modal */}
        {selectedBook && (
          <ReviewsModal 
            isOpen={!!selectedBook}
            onClose={handleCloseReviews}
            bookTitle={selectedTitle}
            reviews={selectedReviews}
          />
        )}
        
        {/* Book Giveaway section */}
        {featured ? <div className="text-center mt-10"><Button asChild variant="storybook" size="lg"><Link to="/books">Explore the whole bookshelf <ArrowRight /></Link></Button></div> : <BookGiveaway />}
      </div>
    </section>
  );
};

export default Books;
