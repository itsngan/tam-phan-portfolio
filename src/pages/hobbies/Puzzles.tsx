import { motion } from "framer-motion";
import PageLayout from "@/components/PageLayout";
import { ExternalLink } from "lucide-react";

const puzzles = [
  { id: 1, name: "Starry Night — 1000pc", brand: "Ravensburger", link: "#", color: "bg-sage-dark" },
  { id: 2, name: "World Map — 1500pc", brand: "Educa", link: "#", color: "bg-secondary" },
  { id: 3, name: "Japanese Garden — 500pc", brand: "Buffalo Games", link: "#", color: "bg-sage-light" },
  { id: 4, name: "Bookshelf — 1000pc", brand: "White Mountain", link: "#", color: "bg-primary" },
  { id: 5, name: "Flower Market — 750pc", brand: "Galison", link: "#", color: "bg-sage-cream" },
  { id: 6, name: "Ocean Life — 1000pc", brand: "Ravensburger", link: "#", color: "bg-secondary" },
];

const Puzzles = () => (
  <PageLayout title="Puzzles" subtitle="Piece by piece" backPath="/hobbies">
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
      {puzzles.map((puzzle, i) => (
        <motion.a
          key={puzzle.id}
          href={puzzle.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group block"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          whileHover={{ y: -3 }}
        >
          <div className={`${puzzle.color} aspect-[4/3] rounded-2xl flex items-center justify-center p-4 border border-border relative`}>
            <span className="font-display text-base font-semibold text-center leading-tight text-foreground/70">{puzzle.name}</span>
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <ExternalLink className="w-4 h-4 text-foreground/50" />
            </div>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{puzzle.brand}</p>
        </motion.a>
      ))}
    </div>
  </PageLayout>
);

export default Puzzles;
