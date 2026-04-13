import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface IntroScreenProps {
  onComplete: () => void;
}

const IntroScreen = ({ onComplete }: IntroScreenProps) => {
  const [phase, setPhase] = useState<"hello" | "name" | "fading">("hello");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("name"), 2000);
    const t2 = setTimeout(() => setPhase("fading"), 4500);
    const t3 = setTimeout(() => onComplete(), 5500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "fading" ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center gradient-hero"
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="text-center">
            <AnimatePresence mode="wait">
              {phase === "hello" && (
                <motion.h1
                  key="hello"
                  className="font-display text-6xl md:text-8xl lg:text-9xl font-medium tracking-tight text-primary-foreground"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  Hello.
                </motion.h1>
              )}
              {phase === "name" && (
                <motion.div
                  key="name"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-primary-foreground">
                    I'm{" "}
                    <span className="italic text-sage-cream">Tam</span>.
                  </h1>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default IntroScreen;
