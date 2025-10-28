"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    name: 'Absur Raziwan Ali',
    text: `Phosfluorescently engage worldwide methodologies
with in web-enabled technology interactively coordinate 
proactive commerce via process centric outside-the-box 
thinking to pursue technology scalable. 
Phosfluorescently engage worldwide methodologies
with in web-enabled technology interactively coordinate 
proactive commerce via process centric outside-the-box 
thinking to pursue technology scalable.  `,
    quoteIcon: '/assets/review2.png',
  },
  {
    name: 'Nina Verma',
    text: `Seamlessly leverage agile frameworks and
            deliver iterative strategies to streamline 
            collaborative thinking for further the proposition.
            Seamlessly leverage agile frameworks and
            deliver iterative strategies to streamline 
            collaborative thinking for further the proposition.
            Seamlessly leverage agile frameworks and
            deliver iterative strategies to streamline 
            collaborative thinking for further the proposition.`,
    quoteIcon: '/assets/review2.png',
  },
  {
    name: 'Rohit Malhotra',
    text: `Efficiently foster goal-oriented networks to
deliver robust solutions and maintain client satisfaction
through innovative methodologies.
Efficiently foster goal-oriented networks to
deliver robust solutions and maintain client satisfaction
through innovative methodologies.`,
    quoteIcon: '/assets/review2.png',
  },
];

const TeamReview = () => {
    const [current, setCurrent] = useState(0);
    
      // Show next testimonial
      const handleNext = () => {
        setCurrent((prev) => (prev + 1) % testimonials.length);
      };
    
      // Show previous testimonial
      const handlePrev = () => {
        setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
      };

        const currentTestimonial = testimonials[current];

      
  return (
    <div className='w-full py-10 md:py-20 bg-[#F8F8F0]'>
            <div className='px-5 md:w-10/12 mx-auto '>
                <div className="flex flex-col md:flex-row justify-between">
            <div className='text-3xl md:text-5xl '>
                Our Dedicated Team <br />
                    Members
            </div>
            <div>
                <p className='text-[#666666] text-sm mt-3 md:mt-0 md:text-lg '>
                    Lorem ipsum dolor sit amet consectetur. Augue netus <br />
                    blandit volutpat sit volutpat eu lacus.
                </p>
                <button className='bg-[#96DD7C] px-10 py-3 rounded-full mt-6 cursor-pointer'>
                    View More
                </button>
            </div>
        </div>
          <div className="mt-16 flex flex-col md:flex-row  md:gap-20">
            <motion.div
                className="relative"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}>
                <Image src='/assets/review1.png' alt='process' width={500} height={500}  />
                <div className="flex gap-3 absolute bottom-3 right-0 ">
                    <Image src='/icons/prev.png' alt='process' width={50} height={50} className='cursor-pointer w-9 md:w-12' onClick={handlePrev}  />
                    <Image src='/icons/next.png' alt='process' width={50} height={50} className='cursor-pointer w-9 md:w-12' onClick={handleNext} />
    
                </div>
            </motion.div>
            <motion.div
          className="mt-10 md:mt-0"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}>
    
                <AnimatePresence mode="wait">
                    <h1 className="text-4xl md:text-5xl">
                    {currentTestimonial.name}
                </h1>
                            <motion.div
                              key={current}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -20 }}
                              transition={{ duration: 0.5 }}
                            >
                              <Image
                                src={currentTestimonial.quoteIcon}
                                alt="quote"
                                width={60}
                                height={60}
                                className="mt-6"
                              />
                              <p className="text-[#10171E] md:text-lg mt-6 whitespace-pre-line leading-relaxed">
                                <span className='font-semibold'>About : </span>{currentTestimonial.text}
                              </p>
                                          
                            </motion.div>
                          </AnimatePresence>
            </motion.div>
          </div>
            </div>
        </div>
  )
}

export default TeamReview
