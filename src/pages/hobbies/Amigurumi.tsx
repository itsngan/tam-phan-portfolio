import { motion } from "framer-motion";
import PageLayout from "@/components/PageLayout";
import { ExternalLink } from "lucide-react";

const projects = [
  { id: 1, name: "Bunny Plushie", pattern: "Free pattern by AllAboutAmi", link: "#", color: "bg-sage-cream" },
  { id: 2, name: "Cactus Set", pattern: "Etsy pattern", link: "#", color: "bg-secondary" },
  { id: 3, name: "Whale Keychain", pattern: "YouTube tutorial", link: "#", color: "bg-sage-light" },
  { id: 4, name: "Flower Bouquet", pattern: "Personal pattern", link: "#", color: "bg-sage-dark" },
  { id: 5, name: "Mushroom Family", pattern: "Ravelry pattern", link: "#", color: "bg-primary" },
  { id: 6, name: "Cat Amigurumi", pattern: "Book pattern", link: "#", color: "bg-secondary" },
];

const Amigurumi = () => (
  <PageLayout title="Amigurumi" subtitle="Crochet creations" backPath="/hobbies">
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
      {projects.map((project, i) => (
        <motion.a
          key={project.id}
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group block"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.08 }}
          whileHover={{ y: -4 }}
        >
          <div className={`${project.color} aspect-square rounded-2xl flex items-center justify-center relative overflow-hidden`}>
            <span className="font-display text-lg font-semibold text-foreground/60 text-center px-4">{project.name}</span>
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <ExternalLink className="w-4 h-4 text-foreground/50" />
            </div>
          </div>
          <p className="mt-2 text-sm text-muted-foreground font-body">{project.pattern}</p>
        </motion.a>
      ))}
    </div>
  </PageLayout>
);

export default Amigurumi;
