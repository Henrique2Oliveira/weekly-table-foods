"use client"

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  const phrases = [
    'People with ADHD',
    'Busy Professionals',
    'Students on Tight Schedules',
    'Health-Conscious Individuals',
    'People with Food Sensitivities',
    'Fitness Enthusiasts',
    'People Who Skip Meals Often',
    'Parents Struggling with Meal Planning',
    'People on a Budget',
    'People with Dietary Restrictions',
  ];


  const [currentPhrase, setCurrentPhrase] = useState(phrases[0]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % phrases.length);
    }, 3000); // Change phrase every 3 seconds

    return () => clearInterval(interval); // Clean up interval on component unmount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setCurrentPhrase(phrases[index]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  return (
    <div className="w-300 py-5 flex justify-items-center text-left">
      <h3 className="text-4xl text-gray-800">
        <span className='text-6xl'>Perfect for:</span>{' '}
        <br />
        <motion.div
          key={currentPhrase} // To trigger animation on every phrase change
          initial={{ opacity: 0, scale: 0.9, rotateY: -90}}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          exit={{ opacity: 0, scale: 0.7}}
          transition={{ duration: 0.4 }}
          whileHover={{ rotate: -2 }}
        >
          {currentPhrase}
        </motion.div>
      </h3>
    </div>
  );
};

export default HeroSection;
