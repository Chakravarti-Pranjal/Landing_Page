'use client'
import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <div className='w-full bg-white'>
      <div className="w-full py-16 md:w-11/12 mx-auto flex flex-col items-center justify-center px-5">

        {/* Animated Heading Section */}
        <motion.div
          className='relative text-center md:text-left w-full'
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl leading-14 md:leading-[8rem] md:text-[6.5rem] font-extrabold lexend pl-3 md:pl-10 text-[#1e1e1e] z-50 mt-12">
            Your trusted <br />
            Digital Partner
          </h1>

          {/* Rotating Arrow Icon with Center Circle */}
          <div className='absolute -top-12 right-0 md:top-1 md:right-30'>
            <div className='relative'>
              <Image
                src='/icons/arrowBtn.png'
                alt='rotating-arrow'
                width={150}
                height={150}
                className='animate-[spin_16s_linear_infinite] w-[90px] h-[90px] md:w-[150px] md:h-[150px]'
              />
              <Image
                src='/icons/circle.png'
                alt='center-dot'
                width={75}
                height={75}
                className='absolute bottom-[1.48rem] left-[1.45rem] md:bottom-[2.4rem] md:left-[2.4rem] w-[45px] h-[45px] md:w-[75px] md:h-[75px]'
              />
            </div>
          </div>
        </motion.div>

        {/* Subtext + Vertical Line */}
        <motion.div
          className="flex items-center w-full md:w-1/2 ml-12 md:ml-80 md:mt-12 justify-between"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <div className='flex gap-4 mt-14 z-[99]'>
            {/* Vertical Line */}
            <span className='px-0.5 py-10 bg-black'></span>

            {/* Subheading Text */}
            <p className='md:text-xl text-[#666666]'>
              We design exceptional brands, products, <br />
              web apps, mobile apps, websites for <br />
              startups and enterprises.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Hero
