import { motion } from "framer-motion";
import { TypingAnimation } from "./TypingAnimation";
import { heroConfig } from "@/lib/siteConfig";

export const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-white text-black">
      <div className="text-center px-8">
        <motion.h1 
          className="text-7xl md:text-9xl font-bold mb-6 tracking-tight"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {heroConfig.name}
        </motion.h1>
        
        <motion.h2 
          className="text-2xl md:text-4xl font-light mb-8 tracking-wide"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        >
          {heroConfig.title}
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-xl md:text-2xl font-light"
        >
          <TypingAnimation 
            text={heroConfig.tagline}
            speed={heroConfig.typingSpeed}
          />
        </motion.div>
      </div>
    </section>
  );
};