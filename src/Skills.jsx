import React from 'react'
import { BsArrowDownRight } from "react-icons/bs";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
const techskills =[
    {
        num: "01",
        title: "Java Fullstack",
        description: 
        "A comprehensive full-stack web application built using Java, Spring Boot, and React. It demonstrates complete end-to-end development including RESTful API design, authentication, CRUD operations, and responsive frontend integration.",
        herf:""
    },
    {
        num: "02",
        title: "Frontend",
        description: 
        "Designed and developed responsive, user-friendly interfaces using React JS, Tailwind CSS, and modern JavaScript frameworks. Focused on component reusability, performance optimization, and seamless user experience.",
        herf:""
    },  
    {
        num: "03",
        title: "Backend",
        description: 
        "Built robust RESTful APIs and microservices using Java and Spring Boot. Implemented authentication, authorization, and efficient data handling with MySQL and JPA/Hibernate integration.",
        herf:""
    },
    {
        num: "04",
        title: "web development",
        description: 
        "Developed full-stack web solutions integrating frontend and backend seamlessly. Ensured scalability, maintainability, and optimized performance across the application lifecycle.",
        herf:""
    }
];

export const Skills = () => {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-0">
         <div className="container mx-auto px-20">
            <motion.div initial={{ opacity: 1, 
            transition: {delay: 2.4, duration: 0.4, ease: "easeIn" },
        }}
        className='grid grid-cols-1 sm:grid-cols-2 gap-[60px]'
        >
            {techskills.map((skill, index)=>{
                return <div key={index} className="flex-1 flex flex-col gap-6 group ">
                    <div className="w-full flex justify-between items-center">
                    <div className="text-5xl font-extrabold  text-outline text-transparent text-outline-hover transition-all">
                        {skill.num}
                    </div>
                    <Link to={skill.herf} className="w-[70px] h-[70px] rounded-full bg-white group-hover:bg-emerald-300 transition-all duration-500 flex justify-center items-center hover:-rotate-45"><BsArrowDownRight className="text-black text-4xl"/></Link>
                    </div>
                    <h2 className=' text-3xl font-bold text-white leading-none group-hover:text-emerald-300 transition-all duration-500'>{skill.title} </h2>
                    <p> {skill.description}</p>
                    <div className='border-b border-white/20 w-full'></div>
                    
                </div>
            })}
        </motion.div>

         </div>
         </section>
  )
}
