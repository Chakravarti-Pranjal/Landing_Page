'use client';

import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';

// Static design card data
const designData = [
  {
    icon: '/assets/services/icon3.svg',
    title: 'Mock-up Design',
    description:
      'Lorem ipsum dolor sit amet consectetur. Augue netus blandit volutpat sit volutpat eu lacus accumsan suspendisse.',
  },
  {
    icon: '/assets/services/icon1.svg',
    title: 'Box Design',
    description:
      'Lorem ipsum dolor sit amet consectetur. Augue netus blandit volutpat sit volutpat eu lacus accumsan suspendisse.',
  },
  {
    icon: '/assets/services/icon2.svg',
    title: 'Brochure Design',
    description:
      'Lorem ipsum dolor sit amet consectetur. Augue netus blandit volutpat sit volutpat eu lacus accumsan suspendisse.',
  },
  {
    icon: '/assets/services/icon4.svg',
    title: 'Brochure Card Design',
    description:
      'Lorem ipsum dolor sit amet consectetur. Augue netus blandit volutpat sit volutpat eu lacus accumsan suspendisse.',
  },
  {
    icon: '/assets/services/icon1.svg',
    title: 'Festival Poster Design',
    description:
      'Lorem ipsum dolor sit amet consectetur. Augue netus blandit volutpat sit volutpat eu lacus accumsan suspendisse.',
  },
  {
    icon: '/assets/services/icon2.svg',
    title: 'UI/UX Designer',
    description:
      'Lorem ipsum dolor sit amet consectetur. Augue netus blandit volutpat sit volutpat eu lacus accumsan suspendisse.',
  },
];

const Designs = () => {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-12 mt-36">
      {/* Loop through design data and render each card with animation */}
      {designData.map((item, index) => (
        <motion.div
          key={index}
          className="relative bg-[url('/assets/services/shape2.svg')] bg-cover bg-no-repeat bg-center w-full h-[300px] p-8 flex flex-col justify-start"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true }}
        >
          {/* Icon Image */}
          <Image src={item.icon} alt="icon" width={80} height={80} />

          {/* Title & Description */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold text-[#1E1E1E]">
              {item.title}
            </h3>
            <p className="text-sm text-[#5F6D7E] mt-2 leading-relaxed">
              {item.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Designs;
