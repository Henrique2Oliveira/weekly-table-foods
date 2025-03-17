import React from 'react'
// import HeroTextChanger from '../heroTextChanger/HeroTextChanger'

const Hero = () => {
  return (
    <div>
      <section className='flex flex-col align-middle text-center gap-3 py-12'>
        {/* <HeroTextChanger /> */}
        <p className='text-[#0c581e] font-light text-[1.2rem] '>Your Weekly Menu</p>
        <h2 className='text-4xl font-light'>Plan your meals with simplicity</h2>
        <p className='text-[#414141] font-light text-[1rem]'>Organize your global culinary journey with our elegant weekly meal planner featuring dishes <br /> from around the world.</p>
      </section>
    </div>
  )
}

export default Hero