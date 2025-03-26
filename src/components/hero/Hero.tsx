import React from 'react'

const Hero = () => {
  return (
    <div>
      <section className='flex flex-col align-middle sm:text-left text-center gap-3 pb-25 pt-5 px-5 mt-8' translate="yes">
        <p className='text-cyan-600 font-light text-[1.2rem] sm:text-[1.4rem] md:text-[1.6rem]'>Struggling with meal consistency?</p>
        <h2 className='text-4xl sm:text-5xl md:text-6xl font-light mb-4'>Plan your meals with simplicity</h2>
        <p className='text-[#414141] font-light text-[1rem] sm:text-[1.1rem] md:text-[1.2rem] dark:text-gray-400'>
          Organize your global culinary journey with our elegant weekly meal planner featuring dishes
          <br /> from around the world.
        </p>
      </section>
    </div>
  )
}

export default Hero