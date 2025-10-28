'use client'
import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <div className='w-full'>
      <div className="w-full py-16 md:w-11/12 mx-auto flex flex-col items-center justify-center px-5 relative">

        <div className='relative'>

          {/* Heading with fade-in */}
          <motion.h1
            className="text-5xl leading-14 md:leading-36 md:text-[6.5rem] font-extrabold lexend pl-3 md:pl-10 text-[#1e1e1e] z-50 mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Our Signature Projects
          </motion.h1>

          {/* Rotating icons */}
          <div className='absolute -top-20 right-0 md:top-1 md:right-30'>
            <div>
              <Image
                src='/icons/arrowBtn.png'
                alt='hero'
                width={90}
                height={90}
                className='mt-10 animate-[spin_16s_linear_infinite] w-[90px] h-[90px] md:w-[150px] md:h-[150px]'
              />
              <Image
                src='/icons/circle.png'
                alt='hero'
                width={45}
                height={45}
                className='mt-10 absolute bottom-[1.48rem] left-[1.45rem] md:bottom-[2.4rem] md:left-[2.4rem] w-[45px] h-[45px] md:w-[75px] md:h-[75px]'
              />
            </div>
          </div>
        </div>

        {/* Paragraph with vertical bar and text */}
        <motion.div
          className="flex items-center w-full md:w-1/2 ml-12 md:ml-80 md:mt-12 justify-between"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className='flex gap-4 mt-14 z-[99]'>
            <span className='px-0.5 py-10 bg-black'></span>
            <p className='md:text-xl text-[#666666]'>
              We design exceptional brands, products, <br />
              web apps, mobile apps, websites for <br />
              startups and enterprises.
            </p>
          </div>

          <div className='hidden'>
            <Image src='/icons/arrowBtn.png' alt='hero' width={120} height={120} className='mt-10 animate-[spin_8s_linear_infinite]' />
            <Image src='/icons/circle.png' alt='hero' width={62} height={62} className='mt-10 absolute bottom-7.5 left-[1.8rem]' />
          </div>

          <div className='hidden md:block absolute right-0 -bottom-15'>
            <Image src='/icons/blocks.svg' alt='solutions' width={100} height={100} className='w-20 h-20' />
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Hero
