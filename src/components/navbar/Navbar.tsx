import React from 'react';
import { ChefHat } from 'lucide-react';
import Link from "next/link";
import ThemeToggle from '../themeToggleDark/ThemeToggle';

const Navbar = () => {
  return (
    <header className='w-full flex flex-row justify-center gap-3 p-6 bg-white dark:bg-gray-900 shadow-md'>
      <Link href="/">
        <ChefHat
          className='w-14 h-14 p-1.5 bg-gradient-to-r text-black  from-blue-300 to-cyan-400 rounded-2xl dark:from-blue-500 dark:to-cyan-600'
          fill='white'
        />
      </Link>
      <Link href="/">
        <div className='flex flex-col justify-center'>
          <h1 className='font-bold text-3xl text-gray-900 dark:text-white'>Weekly Table Foods</h1>
          <h2 className='text-gray-600 dark:text-gray-400'>Global flavors, simple meal planning</h2>
        </div>
      </Link>
      <ThemeToggle />
    </header>
  );
}

export default Navbar;
