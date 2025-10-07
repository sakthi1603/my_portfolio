import React from 'react';
import image from './assets/sathiya.png'; 
import { FiDownload } from "react-icons/fi";
import { Social } from './component/ui/Social';
import { delay, motion } from 'framer-motion';
import { Stats } from './component/Stats';

export const Home = () => {
  return (
    <section className="min-h-screen ">
      <div className="container mx-auto px-20">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 md:gap-16 lg:gap-24 py-12">

          {/* Text Section */}
          <div className="text-center xl:text-left">
            <span className='text-3xl shadow '>JAVA FULL STACK DEVELOPER</span>
            <h1 className="text-[48px] xl:text-[80px] leading-[1.1] font-semibold mb-6">
              Hello I'm <br/><span className='text-emerald-400'>Sathiyaseelan</span>
            </h1>
            <p className="max-w-[500px] mb-9 text-white/80">
              I am passionate about using technology to solve a problem for an effective solution. And I'm proficient in programming languages and problem-solving techniques.
            </p>
            <div className='flex flex-col md:flex-row items-center justify-center gap-4'>
              <button className='px-4 py-1 rounded-xl border border-emerald-400 hover:bg-emerald-600 hover:text-white '>
                <span className='flex uppercase'><a href="../public/SATHIYASEELAN K.pdf" download={"Sathiyaseelan_Resume.pdf"}>Download CV <FiDownload className='text-xl' /></a></span>
              </button>
              <div className='mb-0'>
                <Social containerStyle="flex gap-6" iconStyle="w-9 h-9 border border-emerald-400 rounded-full flex justify-center items-center text-emerald-400 text-base hover:bg-emerald-400 hover:text-white hover:transition-all duration-500" />
              </div>
            </div>
          </div>

          {/* Image & Animated Circle */}
          <div className="relative flex-shrink-0 w-[350px] h-[350px] md:w-[450px] md:h-[450px] flex items-center justify-center"  >
            
            {/* Animated Circular Stroke with Randomized Dash Lengths */}
            <motion.svg 
              className="absolute w-full h-full"
              fill="transparent" 
              viewBox="0 0 560 560"
              xmlns="http://www.w3.org/2000/svg"
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
            >
              <motion.circle 
                cx="280" cy="280" r="240"
                stroke="#34d399" strokeWidth="4" 
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ strokeDasharray: "24  10 0 0" }}
                animate={{ 
                  strokeDasharray: [
                    "15 120 25 25 ","16 25 92 72",  
                    "4 60 22 2"  
                      
                  ],
                  transition: { delay: 2, duration: 4, repeat: Infinity, ease: "easeInOut" }
                }}
              />
            </motion.svg>

            {/* Profile Image */}
            <motion.div
              className="relative z-10"
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1, transition: { delay: 2, duration: 0.4, ease: 'easeIn' } }}
            >
              <img 
                src={image} 
                alt="Profile" 
                className="w-64 h-64 md:w-80 md:h-80 border-none rounded-full mix-blend-lighten"
              />
            </motion.div>

          </div>

        </div>
        <div className="mt-10 md:mt-20">
         <Stats/>
         </div>
        
      </div>
      
    </section>
  );
};
