import React from 'react'
import { Link, useLocation } from "react-router-dom"

export const Nav = () => {
    const location = useLocation(); 

  const getActiveClass = (path) =>
    location.pathname === path ? "border-b-2 text-xl  border-emerald-300 text-emerald-300" : "text-white hover:opacity-60 transition-opacity" ;
  return (
    <nav className='flex gap-8 '>
        <Link to={"/"} className={`pb-2 ${getActiveClass("/")}`}>Home</Link>
        <Link to={"/education"} className={`pb-2 ${getActiveClass("/education")}`}>Education</Link>
        <Link to={"/skills"} className={`pb-2 ${getActiveClass("/skills")}`}>Skills</Link>
        <Link to={"/project"} className={`pb-2 ${getActiveClass("/project")}`}>Project</Link>
        <Link to={"/about"} className={`pb-2 ${getActiveClass("/about")}`}>About</Link>
        <Link to={"/contact"} className={`pb-2 ${getActiveClass("/contact")}`}>Contact</Link>
    </nav>
  )
}
