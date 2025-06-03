
import React from 'react';
import Image from 'next/image';

const Hero = () => {
  return (
    <div className='flex flex-col-reverse md:flex-row '>
      <section className="flex flex-col items-center sm:items-baseline align-middle text-left gap-4 pb-10 pt-5 px-5 mt-8 max-w-[100vw]" translate="yes">
        {/* Attention-Grabbing Hook */}
        <p className="text-gray-700-500 font-bold text-[0.8rem] sm:text-[1.2rem] md:text-[1.3rem]">
          😱 You&apos;re wasting HOURS every week <br /> thinking about what to eat...
        </p>

        {/* Main Headline - Solution */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-black dark:text-white">
          No More Stress. <br />
        </h2>

        {/* Problem Awareness & Value Proposition */}
        <p className="text-[#616161] font-medium text-[0rem] sm:mb-10 sm:text-[1.1rem] md:text-[1.2rem] dark:text-gray-400 mt-2">
          Imagine opening your fridge and knowing EXACTLY what’s for breakfast,<br /> lunch, and dinner—WITHOUT stressing, overspending, or eating junk.
        </p>

        {/* Key Benefits */}
        <div className="flex flex-col gap-3 text-[#616161] font-medium text-[1rem] sm:text-[1.1rem] md:text-[1.2rem] dark:text-gray-400">
          <div className="flex items-center gap-3  ml-4">
            <span>🔥 Plan your meals in minutes.</span>
          </div>

          <div className="flex items-center gap-3  ml-4">
            <span>👀 Organize your grocery list automatically.</span>
          </div>

          <div className="flex items-center gap-3  ml-4">
            <span>💡 Stay consistent without thinking about it.</span>
          </div>
        </div>

        {/* Call to Action */}
        <p className="text-white dark:text-white text-[1.2rem] sm:text-[1.4rem] mt-5 font-bold text-center bg-cyan-600 dark:bg-cyan-600 py-3 px-5 rounded-lg shadow-lg">
          🥗+📝= Results<br />

        </p>
      </section>
      <Image alt="hero image cover" src="/images/hero.png" width={500} height={500} className='sm:flex sm:justify-center sm:align-middle sm:rounded-3xl sm:m-8 sm:shadow-2xl h:5 sm:h-1/3 w-auto' />
    </div>
  );
};

export default Hero;
