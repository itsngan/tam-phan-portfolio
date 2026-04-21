import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Briefcase, Heart, UtensilsCrossed, Sparkles } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

const menuItems = [
  { label: "My Story", path: "/my-story", icon: Sparkles, description: "Get to know me" },
  { label: "Career", path: "/career", icon: Briefcase, description: "Resume & Education" },
  { label: "Hobbies", path: "/hobbies", icon: Heart, description: "What I love" },
  { label: "Food Recs", path: "/food", icon: UtensilsCrossed, description: "Favourite eats" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.5 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const MainMenu = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center gradient-hero px-6 py-16">
      {/* Profile Section */}
      <motion.div
        className="flex flex-col items-center mt-12 mb-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h4 className="text-primary-foreground/60 font-body text-sm uppercase tracking-widest mb-4">
          [Website in Progress]
        </h4>
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-primary-foreground/30 shadow-xl mb-6">
          <img
            src={profilePhoto}
            alt="Tam's profile photo"
            width={512}
            height={512}
            className="w-full h-full object-cover"
          />
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-semibold text-primary-foreground mb-2">
          Tam Phan
        </h2>
        <p className="text-primary-foreground/80 font-body text-base md:text-lg text-center max-w-md leading-relaxed">
          I am a 4th-year Accounting major with a passion for consulting, tax, and cost management. 
          As the Projects Director of Atkinson Professional Accounting Association (APAA), I love bringing students and industry professionals together through exciting events. My current experiences as a PASS Leader and Research Assistant at York University have ignited my love for problem-solving and helping others, as well as improved my skills in communication and leadership. 
          With CPA and CFA designations in my sights, I’m eager to dive deeper into the financial world. Always curious and excited to learn new things, I’m all about growth, connection, and spreading positive energy!
        </p>
      </motion.div>

      {/* Divider */}
      <motion.div
        className="w-16 h-0.5 bg-primary-foreground/20 rounded-full mb-8"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      />

      {/* Explore heading */}
      <motion.p
        className="text-primary-foreground/60 font-body text-sm uppercase tracking-widest mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        More about me
      </motion.p>

      {/* Menu cards */}
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl w-full"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {menuItems.map((mi) => (
          <motion.button
            key={mi.path}
            variants={item}
            onClick={() => navigate(mi.path)}
            className="group flex flex-col items-center gap-2 p-6 rounded-2xl 
                       bg-primary-foreground/10 border border-primary-foreground/20 backdrop-blur-sm
                       hover:bg-primary-foreground/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary-foreground/5
                       hover:-translate-y-1 cursor-pointer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
              <mi.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="font-display text-base font-semibold text-primary-foreground">{mi.label}</h3>
            <p className="text-xs text-primary-foreground/50">{mi.description}</p>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
};

export default MainMenu;
