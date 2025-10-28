'use client';
import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';

// Hero section content (can be made dynamic via props or CMS)
const heroContent = {
  heading: "Blog And <br /> Articles",
  description: `We design exceptional brands, products, 
web apps, mobile apps, websites for 
startups and enterprises.`,
  rotatingArrow: '/icons/arrowBtn.png',
  centerCircle: '/icons/circle.png',
  blocksIcon: '/icons/blocks.svg'
};

const Hero = () => {
  return (
    <div className='w-full'>
      <div className="w-full py-16 md:w-11/12 mx-auto flex flex-col items-center justify-center px-5 relative">
        
        {/* Animated Heading */}
        <motion.div
          className='relative flex flex-col md:flex-row justify-between'
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl -ml-24 md:-ml-[35rem] leading-14 md:leading-[7.5rem] md:text-[7.5rem] font-extrabold lexend text-[#1e1e1e] z-50 mt-12" dangerouslySetInnerHTML={{ __html: heroContent.heading }} />
            
        </motion.div>

        {/* Rotating Arrow with Center Circle */}
        <div className='absolute top-5 right-10 md:top-24 md:right-[7.5rem] z-10'>
          <div className='relative'>
            {/* Rotating outer image */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
            >
              <Image
                src={heroContent.rotatingArrow}
                alt='rotating-arrow'
                width={150}
                height={150}
                className='w-[90px] h-[90px] md:w-[150px] md:h-[150px]'
              />
            </motion.div>

            {/* Static center circle */}
            <Image
              src={heroContent.centerCircle}
              alt='circle'
              width={75}
              height={75}
              className='absolute bottom-[1.48rem] left-[1.45rem] md:bottom-[2.4rem] md:left-[2.4rem] w-[45px] h-[45px] md:w-[75px] md:h-[75px]'
            />
          </div>
        </div>

        {/* Description and blocks icon */}
        <div className="flex items-center w-full md:w-1/2 ml-12 md:ml-80 md:mt-12 justify-between">
          {/* Text description with vertical bar */}
          <motion.div
            className='flex gap-4 mt-14 z-[99]'
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className='px-0.5 py-10 bg-black'></span>
            <p className='md:text-xl text-[#666666] whitespace-pre-line'>
              {heroContent.description}
            </p>
          </motion.div>

          {/* Decorative blocks icon in bottom right */}
          <motion.div
            className='hidden md:block absolute right-0 -bottom-15'
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Image
              src={heroContent.blocksIcon}
              alt='solutions'
              width={100}
              height={100}
              className='w-20 h-20'
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
