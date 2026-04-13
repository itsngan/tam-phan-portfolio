import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageLayout from "@/components/PageLayout";
import { Star, ExternalLink, X } from "lucide-react";

interface Book {
  id: number;
  title: string;
  author: string;
  rating: number;
  review: string;
  coverColor: string;
  goodreadsUrl: string;
}

const books: Book[] = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho", rating: 5, review: "A beautiful story about following your dreams. Truly life-changing.", coverColor: "bg-sage-dark", goodreadsUrl: "https://www.goodreads.com" },
  { id: 2, title: "Educated", author: "Tara Westover", rating: 5, review: "Incredibly powerful memoir about the transformative power of education.", coverColor: "bg-secondary", goodreadsUrl: "https://www.goodreads.com" },
  { id: 3, title: "Atomic Habits", author: "James Clear", rating: 4, review: "Practical and actionable guide to building better habits.", coverColor: "bg-primary", goodreadsUrl: "https://www.goodreads.com" },
  { id: 4, title: "The Great Gatsby", author: "F. Scott Fitzgerald", rating: 4, review: "A timeless classic with beautiful prose.", coverColor: "bg-sage-dark", goodreadsUrl: "https://www.goodreads.com" },
  { id: 5, title: "Thinking, Fast and Slow", author: "Daniel Kahneman", rating: 4, review: "Fascinating insights into how we think and make decisions.", coverColor: "bg-secondary", goodreadsUrl: "https://www.goodreads.com" },
  { id: 6, title: "Little Women", author: "Louisa May Alcott", rating: 5, review: "A heartwarming story of sisterhood and growing up.", coverColor: "bg-primary", goodreadsUrl: "https://www.goodreads.com" },
];

const Stars = ({ count }: { count: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < count ? "fill-sage-DEFAULT text-sage-DEFAULT" : "text-border"}`} />
    ))}
  </div>
);

const Books = () => {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  return (
    <PageLayout title="Favourite Books" subtitle="My reading list" backPath="/hobbies">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
        {books.map((book, i) => (
          <motion.button
            key={book.id}
            className="group text-left cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            onClick={() => setSelectedBook(book)}
            whileHover={{ y: -4 }}
          >
            {/* Book cover */}
            <div className={`${book.coverColor} aspect-[2/3] rounded-xl flex items-end p-4 relative overflow-hidden`}>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
              <div className="relative z-10">
                <p className="font-display text-sm font-semibold text-primary-foreground leading-tight">{book.title}</p>
                <p className="text-xs text-primary-foreground/70 mt-1">{book.author}</p>
              </div>
            </div>
            <div className="mt-2">
              <Stars count={book.rating} />
            </div>
          </motion.button>
        ))}
      </div>

      {/* Review popup */}
      <AnimatePresence>
        {selectedBook && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-foreground/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedBook(null)}
          >
            <motion.div
              className="bg-background border border-border rounded-2xl p-8 max-w-md w-full shadow-2xl"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground">{selectedBook.title}</h3>
                  <p className="text-muted-foreground">{selectedBook.author}</p>
                </div>
                <button onClick={() => setSelectedBook(null)} className="p-1 hover:bg-accent rounded-lg transition-colors">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              <Stars count={selectedBook.rating} />
              <p className="mt-4 text-foreground/80 font-body leading-relaxed">{selectedBook.review}</p>
              <a
                href={selectedBook.goodreadsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                View on Goodreads <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
};

export default Books;
