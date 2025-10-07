import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { CiMenuFries } from "react-icons/ci";

export const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  
  React.useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <>
      
      <button onClick={() => setIsOpen(true)} className="flex items-center">
        <CiMenuFries className="text-[32px] text-teal-400 cursor-pointer" />
      </button>

      
      {isOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="fixed top-0 right-0 w-64 h-full bg-gray-900 text-white p-6 z-50 shadow-lg"
        >
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 text-white text-xl"
          >
            ✕
          </button>

          <h2 className="text-2xl font-semibold mb-4">Menu</h2>

          <nav className="flex flex-col gap-4">
            <Link to="/" className="pb-2" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/education" className="pb-2" onClick={() => setIsOpen(false)}>Education</Link>
            <Link to="/skills" className="pb-2" onClick={() => setIsOpen(false)}>Skills</Link>
            <Link to="/project" className="pb-2" onClick={() => setIsOpen(false)}>Project</Link>
            <Link to="/about" className="pb-2" onClick={() => setIsOpen(false)}>About</Link>
            <Link to="/contact" className="pb-2" onClick={() => setIsOpen(false)}>Contact</Link>
          </nav>
        </motion.div>
      )}
    </>
  );
};
