"use client";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <div className="w-full">
      <div className="w-full py-16 md:w-11/12 mx-auto flex flex-col items-center justify-center px-5 relative">
        
        {/* Heading Section with Slide & Fade Animation */}
        <motion.div
          className="relative flex flex-col md:flex-row justify-between"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl -ml-24 md:-ml-[25rem] leading-14 md:leading-36 md:text-[7.5rem] font-extrabold lexend text-[#1e1e1e] z-50 mt-12">
            Contact Us
          </h1>
        </motion.div>

        {/* Rotating Arrow with Center Icon */}
        <motion.div
          className="absolute top-5 right-10 md:top-24 md:right-[7.5rem] z-10"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
        >
          <div className="relative">
            <Image
              src="/icons/arrowBtn.png"
              alt="hero"
              width={90}
              height={90}
              className="animate-[spin_16s_linear_infinite] w-[90px] h-[90px] md:w-[150px] md:h-[150px]"
            />
            <Image
              src="/icons/circle.png"
              alt="hero"
              width={45}
              height={45}
              className="absolute bottom-[1.48rem] left-[1.45rem] md:bottom-[2.4rem] md:left-[2.4rem] w-[45px] h-[45px] md:w-[75px] md:h-[75px]"
            />
          </div>
        </motion.div>

        {/* Description Text Section */}
        <motion.div
          className="flex items-center w-full md:w-1/2 ml-12 md:ml-80 md:mt-20 justify-between"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex gap-4 mt-14 z-[99]">
            <span className="px-0.5 py-10 bg-black"></span>
            <p className="md:text-xl text-[#666666]">
              We design exceptional brands, products, <br />
              web apps, mobile apps, websites for <br />
              startups and enterprises.
            </p>
          </div>

          {/* Hidden arrow (kept for layout parity) */}
          <div className="hidden">
            <Image
              src="/icons/arrowBtn.png"
              alt="hero"
              width={120}
              height={120}
              className="mt-10 animate-[spin_8s_linear_infinite]"
            />
            <Image
              src="/icons/circle.png"
              alt="hero"
              width={62}
              height={62}
              className="mt-10 absolute bottom-7.5 left-[1.8rem]"
            />
          </div>

          {/* Decorative block image (desktop only) */}
          <motion.div
            className="hidden md:block absolute right-0 -bottom-15"
            initial={{ opacity: 0, rotate: -10 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Image
              src="/icons/blocks.svg"
              alt="solutions"
              width={100}
              height={100}
              className="w-20 h-20"
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
