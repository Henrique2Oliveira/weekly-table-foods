import React from 'react';
import { ChefHat } from 'lucide-react';
import Link from "next/link";
import ThemeToggle from '../themeToggleDark/ThemeToggle';

const Navbar = () => {
  return (
    <header className=" w-full flex flex-row justify-center items-center gap-4 px-2 sm:px-6 py-4 bg-white dark:bg-gray-900 shadow-md">
      <Link href="/" aria-label="HomePage Link (Icon)">
        <ChefHat
          className=' sm:w-14 sm:h-14 w-9 h-9 p-1 sm:p-1.5 bg-gradient-to-r text-black dark:text-black from-blue-300 to-cyan-400 rounded-2xl dark:from-blue-500 dark:to-cyan-600'
          fill='white'
        />
      </Link>
      <Link href="/" aria-label="HomePage Link">
        <div className='flex flex-col justify-center'>
          <h1 className='font-bold text-[1.3rem] sm:text-3xl text-gray-900 dark:text-white'>Weekly Table Foods</h1>
          <h2 className='text-gray-600 dark:text-gray-400 text-[0.6rem] sm:text-[1rem]'>Global flavors, simple meal planning</h2>
        </div>
      </Link>
      <ThemeToggle />
    </header>
  );
}

export default Navbar;
