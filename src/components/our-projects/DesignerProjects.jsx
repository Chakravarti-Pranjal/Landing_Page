'use client'
import Image from 'next/image'
import React from 'react'
import Marquee from 'react-fast-marquee'
import { motion } from 'framer-motion'

const DesignerProjects = () => {

  // Marquee text items
  const slideText = [
    "UI/UX Design",
    "Flyer Design",
    "Social Media Design",
    "Box Design",
    "Mock-up Design"
  ];

  // Designer project data
  const designProjects = [
    {
      img: "/assets/Design/designPro1.svg",
      label: "Flex Design"
    },
    {
      img: "/assets/Design/designPro2.svg",
      label: "Brochure Design"
    },
    {
      img: "/assets/Design/designPro3.svg",
      label: "Mock-Up Design",
      single: true // For middle column
    },
    {
      img: "/assets/Design/designPro4.svg",
      label: "Box Design"
    }
  ];

  return (
    <div className='w-full bg-[#f8f8f0] py-10 md:py-28'>

      {/* Scrolling marquee section */}
      <div>
        <Marquee className='w-full bg-[#EEEEE6] py-4' speed={120}>
          {slideText.map((slide, index) => (
            <div key={index} className='text-[#757562] font-bold text-2xl flex items-center justify-center gap-10 ml-20'>
              <span>{slide}</span>
              <Image src='/icons/star.png' alt='star' width={30} height={30} />
            </div>
          ))}
        </Marquee>
      </div>

      {/* Main design project cards */}
      <div className="md:w-11/12 px-5 mx-auto mt-28 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Left Column: Two stacked cards */}
        <motion.div
          className='flex flex-col gap-6'
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {designProjects.slice(0, 2).map((item, idx) => (
            <div key={idx} className='relative'>
              <Image src={item.img} alt={item.label} width={380} height={200} />
              <button className='bg-[#96DD7C] px-4 py-3.5 rounded-full absolute bottom-2 -right-1'>{item.label}</button>
            </div>
          ))}
        </motion.div>

        {/* Middle Column: One large card */}
        <motion.div
          className='relative'
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Image src={designProjects[2].img} alt={designProjects[2].label} width={380} height={200} />
          <button className='bg-[#96DD7C] px-4 py-3.5 rounded-full absolute bottom-2 md:bottom-18 -right-2'>
            {designProjects[2].label}
          </button>
        </motion.div>

        {/* Right Column: One card + heading & text */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className='relative'>
            <Image src={designProjects[3].img} alt={designProjects[3].label} width={380} height={200} className='w-[380px]' />
            <button className='bg-[#96DD7C] px-8 py-3.5 rounded-full absolute bottom-0 right-0'>{designProjects[3].label}</button>
          </div>

          {/* Text description below card */}
          <div className='mt-8 hidden md:block'>
            <h1 className='text-5xl'>UI/UX Designer Projects</h1>
            <p className='text-[#666] md:text-[19px] mt-6'>
              Lorem ipsum dolor sit amet consectetur.
              Sed quam et amet ornare amet..
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  )
}

export default DesignerProjects
