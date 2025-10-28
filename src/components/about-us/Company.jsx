'use client'
import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'

const Company = () => {
  const router = useRouter()
  return (
    <div className='w-full bg-[#f8f8f0] py-16 md:py-32 overflow-hidden'>
      <div className="md:w-11/12 px-5 relative mx-auto flex flex-col md:flex-row gap-10 md:gap-12">

        {/* Decorative SVG Block */}
        <div className='hidden md:block absolute right-0 -top-32 z-0'>
          <Image
            src='/icons/blocks.svg'
            alt='decorative-blocks'
            width={100}
            height={100}
            className='w-20 h-20'
          />
        </div>

        {/* Left Content Block with Animation */}
        <motion.div
          className='flex-1 z-10'
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h1 className='text-3xl md:text-5xl mb-10'>About our Company</h1>
          <p className='text-[#666666] md:text-lg'>
            Simply dummy text of the printing and typesetting <br className='hidden md:block' />
            industry. Lorem had ceased to been the industry's <br className='hidden md:block' />
            standard dummy text ever since the 1500s, when <br className='hidden md:block' />
            an unknown printer took a galley.
          </p>
          <p className='mt-2 mb-5 text-[#666666] text-lg'>
            Simply dummy text of the printing and typesetting <br className='hidden md:block' />
            industry.
          </p>

          <button onClick={() => router.push('/contact-us')} className='bg-[#96DD7C] rounded-full px-10 py-3 mt-4 mb-8 cursor-pointer'>
            Contact Us
          </button>

          <Image
            src='/assets/About/about1.svg'
            alt='about-left'
            width={500}
            height={300}
          />
        </motion.div>

        {/* Right Image Block with Animation */}
        <motion.div
          className='hidden md:block flex-1 z-10'
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <Image
            src='/assets/About/about2.svg'
            alt='about-right'
            width={680}
            height={800}
            className='w-full h-auto'
          />
        </motion.div>
      </div>
    </div>
  )
}

export default Company
