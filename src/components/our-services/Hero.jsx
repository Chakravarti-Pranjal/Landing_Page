'use client';

import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="w-full">
      <div className="w-full py-16 md:w-11/12 mx-auto flex flex-col items-center justify-center px-5">

        {/* === Hero Heading with Icon === */}
        <div className="relative w-full">
          {/* Animated heading */}
          <motion.h1
            className="text-5xl leading-14 md:leading-[7rem] md:text-[6rem] font-extrabold lexend pl-3 md:pl-10 text-[#1e1e1e] z-50 mt-12"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Our Company Services
          </motion.h1>

          {/* Rotating icon positioned top-right */}
          <div className="absolute -top-20 right-0 md:top-1 md:right-30" developer="Developed by Pranjal Chakravarti">
            <div className="relative">
              {/* Outer rotating image */}
              <Image
                src="/icons/arrowBtn.png"
                alt="spin icon"
                width={150}
                height={150}
                className="mt-10 animate-[spin_16s_linear_infinite] w-[90px] h-[90px] md:w-[150px] md:h-[150px]"
              />
              {/* Inner circle icon */}
              <Image
                src="/icons/circle.png"
                alt="center"
                width={75}
                height={75}
                className="absolute bottom-[1.48rem] left-[1.45rem] md:bottom-[2.4rem] md:left-[2.4rem] w-[45px] h-[45px] md:w-[75px] md:h-[75px]"
              />
            </div>
          </div>
        </div>

        {/* === Subheading / Tagline === */}
        <motion.div
          className="flex items-center w-full md:w-1/2 ml-12 md:ml-80 md:mt-24 justify-between"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex gap-4 mt-14 z-[99]">
            <span className="px-0.5 py-10 bg-black"></span>
            <p className="md:text-xl text-[#666666]">
              We design exceptional brands, products, <br />
              web apps, mobile apps, websites for <br />
              startups and enterprises.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
