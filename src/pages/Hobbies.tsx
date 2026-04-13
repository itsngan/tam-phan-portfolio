import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import { BookOpen, Scissors, Puzzle, Gamepad2 } from "lucide-react";

const hobbies = [
  { label: "Books", path: "/hobbies/books", icon: BookOpen, color: "from-sage-dark to-sage-DEFAULT" },
  { label: "Amigurumi", path: "/hobbies/amigurumi", icon: Scissors, color: "from-sage-DEFAULT to-sage-light" },
  { label: "Puzzles", path: "/hobbies/puzzles", icon: Puzzle, color: "from-sage-light to-sage-cream" },
  { label: "Games", path: "/hobbies/games", icon: Gamepad2, color: "from-sage-dark to-sage-DEFAULT" },
];

const Hobbies = () => {
  const navigate = useNavigate();

  return (
    <PageLayout title="Hobbies" subtitle="Things I love">
      {/* Branching visual */}
      <div className="relative flex flex-col items-center py-10">
        {/* Central stem */}
        <div className="absolute top-0 bottom-0 w-0.5 bg-border left-1/2 -translate-x-1/2" />

        <div className="space-y-12 w-full max-w-lg relative z-10">
          {hobbies.map((hobby, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={hobby.label}
                className={`flex items-center gap-6 ${isLeft ? "flex-row" : "flex-row-reverse"}`}
                initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {/* Branch line */}
                <div className={`flex-1 h-0.5 bg-border ${isLeft ? "" : ""}`} />

                {/* Node */}
                <motion.button
                  onClick={() => navigate(hobby.path)}
                  className="flex items-center gap-4 bg-card border border-border rounded-2xl px-6 py-5 
                             hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 transition-all
                             cursor-pointer min-w-[200px]"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <div className={`w-12 h-12 rounded-xl gradient-sage flex items-center justify-center shrink-0`}>
                    <hobby.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <span className="font-display text-lg font-semibold text-foreground">{hobby.label}</span>
                </motion.button>

                <div className={`flex-1 h-0.5 bg-transparent`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </PageLayout>
  );
};

export default Hobbies;
