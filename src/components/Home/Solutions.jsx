'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import { motion } from 'framer-motion'

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (custom) => ({
    opacity: 1,
    y: 0,
    transition: { delay: custom * 0.2, duration: 0.6, ease: 'easeOut' }
  }),
}

const Solutions = () => {
  const [content] = useState({
    heading: "Digital agency problems and their best solutions",
    introText: "Crafting compelling digital experiences that captivate audiences and drive meaningful connections. Our digital agency combines innovation, strategy, and expertise to fuel your online success. On the other hand, we denounce righteous indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment.",
    smallText: "Crafting compelling digital experiences that captivate audiences and drive meaningful connections. Our digital agency",
    images: {
      block: '/icons/blocks.svg',
      left: '/assets/sol1.svg',
      bottom: '/assets/sol2.svg',
    }
  });

  return (
    <section className='pt-20 w-full bg-[#f8f8f0] pb-10 md:py-14'>
      <div className='px-4 md:px-0 md:w-10/12 mx-auto py-6 flex flex-col'>

        {/* Header */}
        <motion.div
          className='flex w-full justify-between items-start'
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          custom={1}
        >
          <div className='md:w-52 h-1 bg-[#10171E] mr-2 mt-4 md:mt-2 px-10' />
          <h2 className='text-3xl md:text-5xl text-[#10171E] md:leading-[4rem]'>
            {content.heading.split(' and ').map((part, i) => (
              <React.Fragment key={i}>
                {part}
                {i === 0 && <br className='hidden md:block' />}
              </React.Fragment>
            ))}
          </h2>
          <div className='hidden md:block'>
            <Image src={content.images.block} alt='icon' width={80} height={80} />
          </div>
        </motion.div>

        {/* Content Area */}
        <div className='mt-16 flex flex-col md:flex-row gap-8'>

          {/* Left side */}
          <motion.div
            className='w-full md:w-5/12 flex flex-col gap-4'
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            custom={2}
          >
            <Image src={content.images.left} alt='solution graphic' width={110} height={100} className='w-full ' />
            <p className='text-[#666666] text-lg md:hidden w-full'>{content.smallText}</p>
          </motion.div>

          {/* Right side */}
          <motion.div
            className='w-full md:w-7/12 flex flex-col justify-center'
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            custom={3}
          >
            <p className='text-[#666666] text-lg hidden md:block'>{content.introText}</p>
            <Image src={content.images.bottom} alt='bottom graphic' width={800} height={400} className='-mt-4' />
            <p className='text-[#666666] mt-4 md:hidden'>{content.introText}</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Solutions;
