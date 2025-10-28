'use client'
import { Check } from 'lucide-react'
import Image from 'next/image'
import React, { useState } from 'react'
import { motion } from 'framer-motion'

// Data for each tab
const tabContent = {
  value: {
    title: "What we Stand for",
    content: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum been the industry's standard dummy text ever since the 1500s, when an unknown printegalley of type`,
    bullets: [
      "Listen to what they say about you",
      "Randomised words which.",
      "Internet tend to repeat predefined chunks",
      "Automate multiple scenarios",
    ],
    footer: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum been the industry's standard dummy`,
    image: '/assets/About/about2.svg',
  },
  mission: {
    title: "Driven by Purpose",
    content: `Our mission is to empower brands through technology and design. We create user-focused solutions for long-term impact.`,
    bullets: [
      "Empower businesses with design & code",
      "Sustainable growth-focused solutions",
      "Collaborative product thinking",
      "Rapid innovation and execution",
    ],
    footer: `We’re on a mission to help businesses unlock their full potential.`,
    image: '/assets/About/about2.svg',
  },
  vision: {
    title: "Innovating for Tomorrow",
    content: `We envision a world where intuitive digital experiences redefine user expectations and drive success across industries.`,
    bullets: [
      "Futuristic design principles",
      "AI-enhanced development processes",
      "Global-first accessibility mindset",
      "Continuous improvement culture",
    ],
    footer: `Our vision keeps us future-ready and people-first.`,
    image: '/assets/About/about2.svg',
  }
}

const Innovation = () => {
  const [activeTab, setActiveTab] = useState('value')
  const data = tabContent[activeTab]

  return (
    <div className='w-full bg-[#f8f8f0] pb-16 md:py-16'>
      <div className="md:w-10/12 px-5 mx-auto flex flex-col md:items-center md:justify-center">

        {/* Header with fade-in animation */}
        <motion.h1
          className='text-3xl md:text-5xl md:text-center'
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Excellence and innovations services
        </motion.h1>

        <motion.p
          className='md:text-center text-[#666666] md:text-lg my-6 leading-7'
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
        >
          Simply dummy text of the printing and typesetting industry. Lorem <br className='hidden md:block' />
          had ceased to been the industry's standard dummy.
        </motion.p>

        {/* Tab buttons */}
        <div className='bg-[#F0F0E7] p-2 md:p-3 rounded-full flex gap-3'>
          <div
            onClick={() => setActiveTab('value')}
            className={`cursor-pointer px-3.5 md:px-8 py-2.5 rounded-full ${activeTab === 'value' ? 'bg-[#96DD7C]' : 'bg-[#FAFAED] shadow-md'}`}
          >
            Our Value
          </div>
          <div
            onClick={() => setActiveTab('mission')}
            className={`cursor-pointer px-3.5 md:px-8 py-2.5 rounded-full ${activeTab === 'mission' ? 'bg-[#96DD7C]' : 'bg-[#FAFAED] shadow-md'}`}
          >
            Our Mission
          </div>
          <div
            onClick={() => setActiveTab('vision')}
            className={`cursor-pointer px-3.5 md:px-8 py-2.5 rounded-full ${activeTab === 'vision' ? 'bg-[#96DD7C]' : 'bg-[#FAFAED] shadow-md'}`}
          >
            Our Vision
          </div>
        </div>

        {/* Bottom section with slide-in animation and dynamic content */}
        <motion.div
          className="md:mt-20 mt-10 flex flex-col md:flex-row gap-16 mx-auto"
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className='md:w-1/2'>
            <h2 className='text-2xl md:text-4xl'>{data.title}</h2>
            <p className="mt-4 text-[#666] mb-8">
              {data.content.split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  <br className='hidden md:block' />
                </span>
              ))}
            </p>

            <div className='flex flex-col gap-4 text-[#666]'>
              {data.bullets.map((item, index) => (
                <div key={index} className='flex gap-2'>
                  <Check /><span>{item}</span>
                </div>
              ))}
            </div>

            <p className="mt-8 text-[#666]">
              {data.footer.split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  <br className='hidden md:block' />
                </span>
              ))}
            </p>
          </div>

          <div>
            <Image src={data.image} alt='about' width={400} height={300} />
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Innovation
