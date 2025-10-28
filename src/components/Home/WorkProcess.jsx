"use client";

import Image from 'next/image';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Data for each process step
const processData = [
  {
    id: '01',
    title: 'Research and Strategy',
    description: 'Conduct thorough market research to understand audience behaviors.',
    image: '/assets/workProcess.svg',

    desktopTitle: 'The work process of our agency',
    desktopDescription: 'Crafting compelling digital experiences that captivate audiences and drive meaningful connections. Our digital agency.'
  },
  {
    id: '02',
    title: 'Creative Brief Ideation',
    description: 'With the strategy set, the creative team develops initial concepts.',
    image: '/assets/workProcess.svg',

    desktopTitle: 'The Creative Ideation of our agency',
    desktopDescription: 'Crafting compelling digital experiences that captivate audiences and drive meaningful connections. Our digital agency.'
  },
  {
    id: '03',
    title: 'Design and Development',
    description: `Transforming concepts into visually engaging digital assets.`,
    image: '/assets/workProcess.svg',

     desktopTitle: 'The Development of our agency',
    desktopDescription: 'Crafting compelling digital experiences that captivate audiences and drive meaningful connections. Our digital agency.'
  },
  {
    id: '04',
    title: 'Launch and Optimization',
    description: 'Deploying assets and refining them based on performance metrics.',
    image: '/assets/workProcess.svg',

    desktopTitle: 'The Optimization of our agency',
    desktopDescription: 'Crafting compelling digital experiences that captivate audiences and drive meaningful connections. Our digital agency.'
  },
];


const WorkProcess = () => {
  const [active, setActive] = useState(processData[0]);

  return (
    <div className='w-full py-14 md:py-20 relative bg-white'>
      <div className="md:w-11/12 mx-auto flex flex-col md:flex-row gap-12 px-5">

        {/* Desktop-only Left section */}
        <motion.div
          key={active.id}
          className="flex-1 hidden md:block"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className='text-3xl md:text-5xl md:leading-[60px] font-semibold'>
            {active.desktopTitle}
          </h2>
          <p className='text-[#666666] text-[15px] md:text-[17px] my-6 md:my-10'>
           {active.desktopDescription}
          </p>

          <Image
            src={active.image}
            alt={active.title}
            width={600}
            height={600}
            className='transition-all duration-500 ease-in-out'
          />
        </motion.div>

        {/* Right section: Interactive process cards */}
        <motion.div
          className='flex flex-col gap-5 flex-1'
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          viewport={{ once: true }}
        >
          {/* Mobile heading */}
          <div className="md:hidden mb-4">
            <h2 className='text-3xl font-semibold'>
              The work process of our agency
            </h2>
            <p className='text-[#666666] text-[15px] mt-2'>
              Crafting compelling digital experiences that captivate audiences and drive meaningful connections.
            </p>
          </div>

          {/* Map through process steps */}
          {processData.map((item, index) => {
            const isActive = active.id === item.id;

            return (
              <div key={item.id}>
                
                {/* Step Card */}
                <div
                  onClick={() => setActive(item)}
                  className={`p-5 md:p-8 rounded-2xl flex justify-between items-center cursor-pointer transition-all duration-300 group 
                    ${isActive ? 'bg-black text-white' : 'bg-[#F8F8F0]/60 hover:bg-black hover:text-white'}`}
                >
                  <div>
                    <h2 className='text-xl md:text-2xl font-semibold'>
                      {item.title}
                    </h2>
                    <p className={`text-[12px] md:text-[14px] mt-3 
                      ${isActive ? 'text-white/80' : 'text-[#666666] group-hover:text-white/80'}`}>
                      {item.description}
                    </p>
                  </div>

                  <div className={`text-3xl md:text-5xl font-semibold 
                    ${isActive ? 'text-[#96DD7C]' : 'text-black group-hover:text-[#96DD7C]'}`}>
                    {item.id}
                  </div>
                </div>

                {/* Show details ABOVE the card if first, otherwise between */}
                {isActive && (
                  <div className="md:hidden bg-white p-5  rounded-xl ">
                    <h2 className='text-xl font-semibold'>{item.title}</h2>
                    <p className='text-sm text-[#666666] my-2'>{item.description}</p>
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={600}
                      height={400}
                      className='w-full h-auto mt-2'
                    />
                  </div>
                )}
              </div>
            );
          })}
        </motion.div>

        {/* Decorative Icon - desktop only */}
        <Image
          src='/icons/blocks.svg'
          alt='decorative'
          width={100}
          height={100}
          className='w-20 h-20 absolute -bottom-10 right-20 hidden md:block'
        />
      </div>
    </div>
  );
};

export default WorkProcess;
