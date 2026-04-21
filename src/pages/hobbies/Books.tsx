import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageLayout from "@/components/PageLayout";
import { Star, ExternalLink, X } from "lucide-react";
import projhailmary from "@/assets/books/project-hail-mary.jpg";
import hungerGames from "@/assets/books/the-hunger-games.jpg";
import sixOfCrows from "@/assets/books/six-of-crows.jpg";
import prideAndPrejudice from "@/assets/books/pride-and-prejudice.jpeg";
import normalPeople from "@/assets/books/normal-people.jpg";
import indianHorse from "@/assets/books/indian-horse.jpg";
import secretHistory from "@/assets/books/the-secret-history.jpg";
import mazeRunner from "@/assets/books/the-maze-runner.jpg";
import warriors from "@/assets/books/warriors.jpeg";
import andThenThereWereNone from "@/assets/books/and-then-there-were-none.jpg";
import bookThief from "@/assets/books/the-book-thief.jpg";
import atonement from "@/assets/books/atonement.jpg";
import sevenHusbands from "@/assets/books/the-seven-husbands-of-evelyn-hugo.jpg";
import daisyJones from "@/assets/books/daisy-jones-and-the-six.jpeg";
import littleLife from "@/assets/books/a-little-life.jpg";
import fear from "@/assets/books/fear.jpeg";

interface Book {
  id: number;
  title: string;
  author: string;
  rating: number;
  review: string;
  coverImage: string;
  goodreadsUrl: string;
}

const books: Book[] = [
  { id: 1, title: "The Hunger Games", author: "Suzanne Collins", rating: 5, review: "", coverImage: hungerGames, goodreadsUrl: "https://www.goodreads.com/book/show/2767052-the-hunger-games" },
  { id: 2, title: "Six of Crows", author: "Leigh Bardugo", rating: 5, review: "", coverImage: sixOfCrows, goodreadsUrl: "https://www.goodreads.com/book/show/23437156-six-of-crows" },
  { id: 3, title: "Pride and Prejudice", author: "Jane Austen", rating: 5, review: "", coverImage: prideAndPrejudice, goodreadsUrl: "https://www.goodreads.com/book/show/129915654-pride-and-prejudice" },
  { id: 4, title: "Normal People", author: "Sally Rooney", rating: 5, review: "", coverImage: normalPeople, goodreadsUrl: "https://www.goodreads.com/book/show/41057294-normal-people" },
  { id: 5, title: "Indian Horse", author: "Richard Wagamese", rating: 5, review: "", coverImage: indianHorse, goodreadsUrl: "https://www.goodreads.com/book/show/11994903-indian-horse" },
  { id: 6, title: "The Secret History", author: "Donna Tartt", rating: 5, review: "", coverImage: secretHistory, goodreadsUrl: "https://www.goodreads.com/book/show/29044.The_Secret_History" },
  { id: 7, title: "The Maze Runner", author: "James Dashner", rating: 5, review: "", coverImage: mazeRunner, goodreadsUrl: "https://www.goodreads.com/book/show/6186357-the-maze-runner" },
  { id: 8, title: "Warriors", author: "Erin Hunter", rating: 5, review: "", coverImage: warriors, goodreadsUrl: "https://www.goodreads.com/book/show/111332.Into_the_Wild" },
  { id: 9, title: "And Then There Were None", author: "Agatha Christie", rating: 5, review: "", coverImage: andThenThereWereNone, goodreadsUrl: "https://www.goodreads.com/book/show/16299.And_Then_There_Were_None" },
  { id: 10, title: "The Book Thief", author: "Markus Zusak", rating: 5, review: "", coverImage: bookThief, goodreadsUrl: "https://www.goodreads.com/book/show/19063.The_Book_Thief" },
  { id: 11, title: "Atonement", author: "Ian McEwan", rating: 5, review: "", coverImage: atonement, goodreadsUrl: "https://www.goodreads.com/book/show/6867.Atonement" },
  { id: 12, title: "Fear: Essential Wisdom for Getting Through the Storm", author: "Thich Nhat Hanh", rating: 5, review: "", coverImage: fear, goodreadsUrl: "https://www.goodreads.com/book/show/13623836-fear" },
];

const tbr: Book[] = [
  { id: 7, title: "The Seven Husbands of Evelyn Hugo", author: "Taylor Jenkins Reid", rating: 0, review: "", coverImage: sevenHusbands, goodreadsUrl: "https://www.goodreads.com/book/show/32620332-the-seven-husbands-of-evelyn-hugo" },
  { id: 8, title: "Daisy Jones and the Six", author: "Taylor Jenkins Reid", rating: 0, review: "", coverImage: daisyJones, goodreadsUrl: "https://www.goodreads.com/book/show/40597810-daisy-jones-the-six" },
  { id: 9, title: "A Little Life", author: "Hanya Yanagihara", rating: 0, review: "", coverImage: littleLife, goodreadsUrl: "https://www.goodreads.com/book/show/22822858-a-little-life" },
];

const currentlyReading = {
  title: "Project Hail Mary",
  author: "Andy Weir",
  description: "AMAZE AMAZE AMAZE",
  coverImage: projhailmary,
};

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
      {/* Currently Reading Section */}
      <div className="mb-12">
        <h2 className="font-display text-2xl font-semibold text-foreground mb-6">Currently Reading</h2>
        <div className="flex gap-6">
          {/* Book Cover */}
          <div className="w-1/4 aspect-[2/3] rounded-xl flex items-end p-4 relative overflow-hidden">
            <img 
              src={currentlyReading.coverImage} 
              alt={`${currentlyReading.title} cover`} 
              className="absolute inset-0 w-full h-full object-cover rounded-xl" 
            />
          </div>
          {/* Book Details */}
          <div className="w-3/4">
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">{currentlyReading.title}</h3>
            <p className="text-muted-foreground mb-4">by {currentlyReading.author}</p>
            <p className="text-foreground/80 font-body leading-relaxed">{currentlyReading.description}</p>
          </div>
        </div>
      </div>

      <h2 className="font-display text-2xl font-semibold text-foreground mb-6">Favourite Books</h2>
      <div className="flex gap-6"></div>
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
            {book.coverImage ? (
              <div className="aspect-[2/3] rounded-xl overflow-hidden relative">
                <img src={book.coverImage} alt={`${book.title} cover`} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-green-950/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-display text-sm font-semibold text-white leading-tight">{book.title}</p>
                  <p className="text-xs text-white/70 mt-1">{book.author}</p>
                </div>
              </div>
            ) : (
              <div className={`${book.coverImage} aspect-[2/3] rounded-xl flex items-end p-4 relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-t from-green-950/50 to-transparent" />
                <div className="relative z-10">
                  <p className="font-display text-sm font-semibold text-primary-foreground leading-tight">{book.title}</p>
                  <p className="text-xs text-primary-foreground/70 mt-1">{book.author}</p>
                </div>
              </div>
            )}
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
