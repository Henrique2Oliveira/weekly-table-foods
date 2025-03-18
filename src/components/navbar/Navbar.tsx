import React from 'react'
import { ChefHat } from 'lucide-react';

const Navbar = () => {
  return (
    <header className='w-full flex flex-row justify-center gap-3 p-9 bg-[#f6f6f6] md:justify-start text-center'>
      <ChefHat color='#EA4C7A' className='w-12 h-12' />
      <div className='flex flex-col align-baseline'>
        <h1 className='font-bold text-3xl'>Weekly Table Foods</h1>
        <h2 className='text-[#3f3f3f]'>Global flavors, simple meal planning</h2>
      </div>
    </header>
  )
}

export default Navbar