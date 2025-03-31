import { CalendarCheck, Globe2, Utensils } from 'lucide-react';
import React from 'react';

const Hero = () => {
  return (
    <div className='flex row'>
      <section className="flex flex-col align-middle text-left gap-4 pb-25 pt-5 px-5 mt-8" translate="yes">
        {/* Problem Statement - Concise */}
        <p className="text-cyan-600 font-light text-[1.2rem] sm:text-[1.4rem] md:text-[1.6rem]">
          Tired of last-minute meal decisions?
        </p>

        {/* Main Headline - Solution */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-light leading-tight">
          <span className='inline-block'>Plan Smarter,</span>  <span className='inline-block'>Eat Better,</span> <br /> Stay Consistent
        </h2>

        {/* Value Proposition - What It Does */}
        <p className="text-[#616161] font-light text-[1rem] sm:text-[1.1rem] md:text-[1.2rem] dark:text-gray-400 mt-2">
          Save time, stay on track, and enjoy delicious meals every day.
          <br />Our effortless meal planner helps you create <i>balanced</i> and <i>goal-driven</i> menus in <span className='text-black dark:text-white'>minutes.</span>
        </p>

        {/* Highlight Features */}
        <div className="flex flex-col gap-3 text-[#616161] font-light text-[1rem] sm:text-[1.1rem] md:text-[1.2rem] dark:text-gray-400">
          <div className="flex items-center gap-3">
            <Utensils className="text-cyan-600 w-6 h-6" />
            <span>Personalized meal suggestions</span>
          </div>

          <div className="flex items-center gap-3">
            <CalendarCheck className="text-cyan-600 w-6 h-6" />
            <span>Easy weekly planning</span>
          </div>

          <div className="flex items-center gap-3">
            <Globe2 className="text-cyan-600 w-6 h-6" />
            <span>Global flavors at your fingertips</span>
          </div>
        </div>
        <p className="text-black dark:text-white text-[1.1rem] sm:text-[1.3rem] mt-5 ml-1 font-medium">
          <span className='inline-block mr-2'> 🥗 Fresh Week, </span>
          <span className='inline-block mr-2'> 🔥 Fresh Start, </span>
          <span className='inline-block mr-2'> 👊 New <span className='text-[1.3rem] sm:text-[1.5rem]'>You!</span></span>
        </p>

      </section>

    </div>
  );
};

export default Hero;
