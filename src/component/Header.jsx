import React from 'react'
import { Link } from "react-router-dom"
import { Button } from './ui/Button'
import { Nav } from './Nav'
import { MobileNav } from './ui/MobileNav'


export const Header = () => {
  return ( 
    <header className='py-8 xl:py-12 '>
      <div className='container mx-auto px-10 flex justify-between items-center'>
      <Link to={'/'}>
      <h1 className='text-4xl  font-semibold '>SATHIYASEELAN<span className='text-emerald-300'>.</span> </h1>
      </Link>
      <div className="hidden lg:flex items-center gap-8">
      <Nav/>
      <Link to={'/contact'}>
      <Button>hire me</Button>
      </Link>
      </div>
      <div className="lg:hidden">
        <MobileNav/>
      </div>
      </div>
    </header>
  )
}
