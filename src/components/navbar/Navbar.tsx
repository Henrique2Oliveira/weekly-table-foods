import React from 'react'
import { UtensilsCrossed } from 'lucide-react';

const Navbar = () => {
  return (
    <header className='w-full flex flex-row justify-center gap-3 p-9 bg-[#f6f6f6] border-b-2 md:justify-start'>
      <UtensilsCrossed color='#EA4C7A' className='w-12 h-12' />
      <div className='flex flex-col align-baseline'>
        <h1 className='font-bold text-3xl'>Weekly Table Foods</h1>
        <p className='text-[#3f3f3f]'>Global flavors, simple meal planning</p>
      </div>
    </header>
  )
}

export default Navbar