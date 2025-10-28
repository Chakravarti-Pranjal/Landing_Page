'use client'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion'

const Hero = () => {
  const [showIcon, setShowIcon] = useState(true);
  const [heading, setHeading] = useState([
    'Creating and digital Agency',
    3000,
    'Crafting your next big thing',
    3000,
  ])


  useEffect(() => {
    const handleScroll = () => {
      setShowIcon(window.scrollY < 1); // hide when scrolled more than 50px
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-full">
      <div className="w-full py-16 md:w-11/12 mx-auto flex flex-col items-center justify-center px-5">
      <div className="relative"> 
      <div className=" text-center">
          <motion.h1
            className="text-4xl md:text-[8rem] h-20 w-full md:h-80 font-extrabold lexend text-[#1e1e1e] z-50 mt-12 md:mt-0"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <TypeAnimation
            sequence={heading} // Same as your `heading` array from `Typical`
            speed={40}
            repeat={Infinity}
            wrapper="span"
            style={{ display: 'inline-block' }}
             />
          </motion.h1>

          
        </div>

         {/* Animated icon - mobile only, hidden on scroll */}
      {showIcon && (
        <div className="fixed top-16 right-4 md:hidden z-50">
          <div className="relative mt-10">
            <Image
              src="/icons/arrowBtn.png"
              alt="hero"
              width={90}
              height={90}
              className="animate-[spin_16s_linear_infinite]"
            />
            <Image
              src="/icons/circle.png"
              alt="hero"
              width={45}
              height={45}
              className="absolute bottom-[1.48rem] left-[1.45rem]"
            />
          </div>
        </div>
      )}
        </div>

        {/* Description and arrow */}
        <div className="flex items-center w-full md:w-3/4 mt-14 lg:mt-20 lg:ml-32 justify-between">
          <motion.div
            className="flex gap-4 z-[99] ml-4 md:ml-36"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
          >
            <span className="px-0.5 py-10 bg-black"></span>
            <p className="md:text-xl text-[#666666]">
              We design exceptional brands, products, <br />
              web apps, mobile apps, websites for <br />
              startups and enterprises.
            </p>
          </motion.div>

          {/* Arrow animation - only visible on md and above */}
          <div className="hidden md:block relative">
            <Image
              src="/icons/arrowBtn.png"
              alt="hero"
              width={120}
              height={120}
              className="mt-10 animate-[spin_16s_linear_infinite]"
            />
            <Image
              src="/icons/circle.png"
              alt="hero"
              width={62}
              height={62}
              className="mt-10 absolute bottom-[1.8rem] left-[1.8rem]"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
