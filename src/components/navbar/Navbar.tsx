import React from 'react'
import { ChefHat } from 'lucide-react';
import Link from "next/link";

const Navbar = () => {
  return (
    <header className='w-full flex flex-row justify-center gap-3 p-12 bg-white'>

      <Link href="/"><ChefHat color='black' fill='white' className='w-14 h-14 p-1.5 bg-gradient-to-r from-blue-300 to-cyan-400 rounded-2xl' /> </Link><Link href="/">
        <div className='flex flex-col align-baseline'>
          <h1 className='font-bold text-3xl'>Weekly Table Foods</h1>
          <h2 className='text-[#3f3f3f]'>Global flavors, simple meal planning</h2>
        </div>
      </Link>
    </header>
  )
}

export default Navbar