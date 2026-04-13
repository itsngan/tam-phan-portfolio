import { motion } from "framer-motion";
import PageLayout from "@/components/PageLayout";

const games = [
  { id: 1, name: "Stardew Valley", icon: "🌾", link: "#", color: "bg-sage-dark" },
  { id: 2, name: "Animal Crossing", icon: "🏝️", link: "#", color: "bg-secondary" },
  { id: 3, name: "Zelda", icon: "⚔️", link: "#", color: "bg-primary" },
  { id: 4, name: "Tetris", icon: "🟦", link: "#", color: "bg-sage-light" },
  { id: 5, name: "Minecraft", icon: "⛏️", link: "#", color: "bg-sage-dark" },
  { id: 6, name: "Pokémon", icon: "⚡", link: "#", color: "bg-secondary" },
  { id: 7, name: "Mario Kart", icon: "🏎️", link: "#", color: "bg-primary" },
  { id: 8, name: "Wordle", icon: "📝", link: "#", color: "bg-sage-light" },
];

const Games = () => (
  <PageLayout title="Games" subtitle="Currently playing" backPath="/hobbies">
    {/* App Store grid */}
    <div className="grid grid-cols-4 sm:grid-cols-4 gap-5 max-w-md mx-auto">
      {games.map((game, i) => (
        <motion.a
          key={game.id}
          href={game.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-2"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.06 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className={`${game.color} w-16 h-16 sm:w-20 sm:h-20 rounded-[22%] flex items-center justify-center text-2xl sm:text-3xl shadow-md`}>
            {game.icon}
          </div>
          <span className="text-xs font-body text-foreground/80 text-center leading-tight">{game.name}</span>
        </motion.a>
      ))}
    </div>
  </PageLayout>
);

export default Games;
