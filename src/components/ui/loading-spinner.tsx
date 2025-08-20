import { motion } from "framer-motion";

export const LoadingSpinner = () => {
  return (
    <div className="barba-loading">
      <motion.div
        className="w-16 h-16 border-4 border-gray-200 border-t-blue-600 rounded-full"
        animate={{ rotate: 360 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </div>
  );
};
