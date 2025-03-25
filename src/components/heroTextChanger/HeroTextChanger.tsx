"use client"

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  const phrases = [
    "busy parents",
    "meal preppers",
    "fitness enthusiasts",
    "working professionals",
    "health-conscious people",
    "weight loss journeys",
    "ADHD warriors",
    "muscle gainers",
    "busy students",
    "night shift workers",
    "protein lovers",
  ];


  const [currentPhrase, setCurrentPhrase] = useState(phrases[0]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % phrases.length);
    }, 1700); // Change phrase every 3 seconds

    return () => clearInterval(interval); // Clean up interval on component unmount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setCurrentPhrase(phrases[index]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  return (
    <div className="py-10 pb-30 my-20 mx-5 sm:mx-0 justify-items-center text-center" translate='yes'>
      <h3 className="sm:text-6xl text-4xl text-gray-800 line ">
        <span className='sm:text-7xl text-5xl dark:text-white'>Made for:</span>{' '}
        <br />
        <motion.div
          key={currentPhrase} // To trigger animation on every phrase change
          initial={{ opacity: 0, scale: 0.9, rotateY: -60 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.5 }}
          className='text-sakura-600'
        >
          {currentPhrase}
        </motion.div>
      </h3>
    </div>
  );
};

export default HeroSection;
