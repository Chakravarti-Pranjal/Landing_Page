'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Testimonials data
const testimonials = [
  {
    name: 'Abdul Rashid',
    role: 'Founder & CEO',
    text: `Phosfluorescently engage worldwide methodologies
with in web-enabled technology interactively coordinate 
proactive commerce via process centric outside-the-box 
thinking to pursue technology scalable.`,
    quoteIcon: '/assets/review2.png',
    userImage: '/assets/review3.png',
  },
  {
    name: 'Nina Verma',
    role: 'Design Head',
    text: `Seamlessly leverage agile frameworks and
deliver iterative strategies to streamline 
collaborative thinking for further the proposition.`,
    quoteIcon: '/assets/review2.png',
    userImage: '/assets/review3.png',
  },
  {
    name: 'Rohit Malhotra',
    role: 'Product Manager',
    text: `Efficiently foster goal-oriented networks to
deliver robust solutions and maintain client satisfaction
through innovative methodologies.`,
    quoteIcon: '/assets/review2.png',
    userImage: '/assets/review3.png',
  },
];

const Testimonial = () => {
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
    <div className="w-full py-10 md:py-20 bg-[#F8F8F0]">
      <div className="px-5 md:px-0 md:w-[85%] mx-auto flex flex-col md:flex-row md:gap-14 ">
        {/* Static Left Side */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Image
            src="/assets/review1.png"
            alt="review"
            width={500}
            height={500}
            className="rounded-md"
          />
          <div className="flex gap-3 absolute bottom-1 -right-2 md:bottom-3 md:right-0 z-10">
            <Image
              src="/icons/prev.png"
              alt="Previous"
              width={50}
              height={50}
              className="cursor-pointer w-9 md:w-12"
              onClick={handlePrev}
            />
            <Image
              src="/icons/next.png"
              alt="Next"
              width={50}
              height={50}
              className="cursor-pointer w-9 md:w-12"
              onClick={handleNext}
            />
          </div>
        </motion.div>

        {/* Dynamic Right Side */}
        <motion.div
          className="mt-10 md:mt-0"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl md:text-5xl mb-8">
            What our clients and <br /> partners reviews
          </h1>

          <AnimatePresence mode="wait">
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
                {currentTestimonial.text}
              </p>

              <div className="flex items-center gap-4 mt-8 md:mt-16">
                <Image
                  src={currentTestimonial.userImage}
                  alt={currentTestimonial.name}
                  width={80}
                  height={80}
                  className="rounded-full"
                />
                <div>
                  <h2 className="text-xl font-semibold">{currentTestimonial.name}</h2>
                  <p className="text-[#666666] text-lg">{currentTestimonial.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Testimonial;
