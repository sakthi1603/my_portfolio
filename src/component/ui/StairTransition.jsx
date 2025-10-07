import React from 'react'
import { AnimatePresence,motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { Stairs } from './Stairs';
export const StairTransition = () => {
    const location = useLocation();
  return (
    <AnimatePresence mode="wait">
        <motion.div
                key={location.pathname}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="w-full h-screen fixed top-0 left-0 right-0 pointer-events-none z-40 flex"
              >
              <Stairs/>
              </motion.div>
              <motion.div className="h-screen w-screen fixed bg-gray-900 top-0 
              pointer-events-none" initial={{opacity: 1}}
              animate={{opacity: 0,transition: {delay: 1, duration: 0.4, ease: 'easeInOut'}}}></motion.div>

    </AnimatePresence>
  )
}
