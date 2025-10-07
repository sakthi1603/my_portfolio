import React from 'react'
import { BsArrowDownRight } from 'react-icons/bs'
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
const educations=[
    {
    course: "SSLC",
    percentage: "79 %",
    from: "Professor Annusammy Higher Secondary School",
    year: "2017",
    herf:""
  },
  {
    course: "HSC",
    percentage: "56 %",
    from: "Professor Annusammy Higher Secondary School",
    year: "2019",
    herf:""
  },
  {
     course: "Bachelor Degree",
    percentage: "59 %",
    from: "Rajiv Gandhi Arts and Science College",
    year: "2022",
    herf:"" 
  },
  {
    course: "Master Degree",
    percentage: "76 %",
    from: "Kanchi Mamunivar Government Institute of Post Graduate Studies and Research ",
    year: "2024" ,
    herf:""
  },
  {
    course: "Java full-stack course",
    from: "besant technology",
    year: "2025",
    herf:""
  }

]

export const Education = () => {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-0">
      <div className="container mx-auto px-20">
        <motion.div initial={{ opacity: 1, 
            transition: {delay: 2.4, duration: 0.4, ease: "easeIn" },
        }}
        className='grid grid-cols-1 sm:grid-cols-2 gap-[60px]'
        >{educations.map((qualification,index)=>{
          return <div key={index} className="flex-1 flex flex-col gap-6 group ">
            <div className="w-full flex justify-between items-center">
              <div className="text-5xl font-extrabold  text-outline text-transparent text-outline-hover transition-all">
                {index+1}
              </div>
              <Link to={qualification.herf} className="w-[70px] h-[70px] rounded-full bg-white group-hover:bg-emerald-300 transition-all duration-500 flex justify-center items-center hover:-rotate-45"><BsArrowDownRight className="text-black text-4xl"/></Link>
            </div>
            <h2 className=' text-3xl font-bold text-white leading-none group-hover:text-emerald-300 transition-all duration-500'>{qualification.course} </h2>
            <h3 className=' text-2xl h-[80px]'>{qualification.from}</h3>
            <h4 className= 'grid grid-cols-2 justify-between'><p><span className= 'font-bold  group-hover:text-cyan-400 transition-all duration-500'>PASSED OUT  </span>{qualification.year}</p><p><span className= 'font-bold  group-hover:text-cyan-400 transition-all duration-500'>SCORE  </span>{qualification.percentage}</p></h4>
            <div className='border-b border-white/20 w-full'></div>
          </div>
        })}
          
        </motion.div></div>
    </section>
    
  )
}
