import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ScrollAnimationWrapperProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export const ScrollAnimationWrapper = ({ 
  children, 
  className = "",
  delay = 0 
}: ScrollAnimationWrapperProps) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }} // Reduced distance for smoother feel
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, // Slightly longer for smoother animation
        delay,
        ease: [0.25, 0.46, 0.45, 0.94] // Custom cubic-bezier for buttery smooth feel
      }}
      viewport={{ 
        once: true, 
        margin: "-100px 0px -100px 0px", // Better trigger area
        amount: 0.3 // Trigger when 30% visible
      }}
      style={{
        willChange: "transform, opacity", // Performance optimization
      }}
    >
      {children}
    </motion.div>
  );
};