import React from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

export const PageTransition = ({ children }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      
      <motion.div
        key={location.pathname}
        initial={{ opacity: 1 }}
        animate={{ opacity: 0}}
        
        transition={{delay: 1, duration: 0.4, ease: "easeInOut" }}
        className="w-full h-screen fixed bg-gray-900 top-0 pointer-events-none"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
