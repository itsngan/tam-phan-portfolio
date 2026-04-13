import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import PageLayout from "@/components/PageLayout";

const storySegments = [
  { year: "Early Days", text: "Growing up with a love for numbers, puzzles, and creativity. Every challenge was an opportunity to learn something new." },
  { year: "High School", text: "Discovering a passion for accounting and business. Balancing academics with hobbies that would shape who I am today." },
  { year: "University", text: "Diving deep into accounting studies while exploring creative outlets — from amigurumi to puzzles, finding joy in the details." },
  { year: "Today", text: "A graduating accounting student ready to bring precision, creativity, and heart to everything I do." },
];

const WalkingFigure = ({ progress }: { progress: number }) => {
  const pathLength = 800;
  const offset = progress * pathLength;

  return (
    <svg viewBox="0 0 200 800" className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-48 opacity-20 pointer-events-none">
      <path
        d="M100,0 C60,200 140,300 100,400 C60,500 140,600 100,800"
        fill="none"
        stroke="hsl(var(--primary))"
        strokeWidth="2"
        strokeDasharray="6 6"
      />
      <circle
        r="6"
        fill="hsl(var(--primary))"
        style={{
          offsetPath: "path('M100,0 C60,200 140,300 100,400 C60,500 140,600 100,800')",
          offsetDistance: `${progress * 100}%`,
        }}
      />
    </svg>
  );
};

const MyStory = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const walkProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <PageLayout title="My Story" subtitle="A journey in progress">
      <div ref={containerRef} className="relative min-h-[200vh] pt-8 pb-20">
        <motion.div style={{ position: "sticky", top: 0, height: "100vh", pointerEvents: "none" }}>
          <WalkingFigure progress={walkProgress.get()} />
        </motion.div>

        <div className="relative z-10 space-y-15 pt-8">
          {storySegments.map((seg, i) => (
            <motion.div
              key={seg.year}
              className={`max-w-md ${i % 2 === 0 ? "mr-auto" : "ml-auto"}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
            >
              <div className="bg-card border border-border rounded-2xl p-8">
                <span className="text-sm font-body font-semibold text-primary uppercase tracking-wider">{seg.year}</span>
                <p className="mt-3 text-foreground font-body leading-relaxed">{seg.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
};

export default MyStory;
