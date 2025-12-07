import React from 'react'
import {easeOut, motion} from 'framer-motion'
import {assets} from '../assets/assets'
const Hero = () => {
  return (
    <motion.div
      initial = {{opacity:0 , x:-50}}
      whileInView={{opacity:1 , x:0}}
      transition={{duration:1.5 , ease:'easeOut'}}
      viewport={{once:true}}
      id='home'
      className='min-h-screen flex items-center pt-20 pb-16 bg-gradient-to-r from from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a]'
      >
        <div className='container mx-auto px-6 flex flex-col md:flex-row items-center justify-between'>
       {/* left side */}
        <div className='md:w-1/2 mb-10 md:mb-0'>
    <h1 className='text-4xl md:text-6xl font-bold mb-4' >Hi, I'm <span className='text-purple'>Shivam Mishra</span></h1>
    <h2 className='text-2xl md:text-4xl font-semibold mb-6 typewriter'>Full Stack Developer</h2>
    <p className='text-lg text-gray-300 mb-8'>I create stunning web experiences with modern technologies and innovative design.</p>
        <div className='flex flex-row space-x-4'>
            <a href="#projects" className='px-6 py3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300 flex items-center'>View work</a>
            <a href="#contact" className='px-6 py-3 border border-purple  rounded-lg font-medium hover:bg-purple/20 transition decoration-purple-300'>Contact Me</a>
        </div>
        </div>
      {/* right side */}
    <div className='md:w-1/2 flex justify-center'>
  <div className='relative w-64 h-64 md:w-80 md:h-80'>

 
<div className="absolute inset-0 flex items-center justify-center">
  <div className="p-[6px] rounded-full bg-gradient-to-br from-yellow-500 via-yellow-300 to-yellow-600 shadow-xl">
    <img
      src={assets.profileImg}
      alt="profile"
      className="rounded-full w-64 h-64 md:w-80 md:h-80 object-cover"
    />
  </div>
</div>

  </div>
</div>




        </div>


    </motion.div>
  )
}

export default Hero
