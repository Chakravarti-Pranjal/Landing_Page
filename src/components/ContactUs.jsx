'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Social links - easily extendable
const socialLinks = [
  { name: 'Dribbble', href: '/dribble' },
  { name: 'Behance', href: '/behance' },
  { name: 'LinkedIn', href: '/linkedin' },
];

const ContactUs = () => {
  // Form state (can be used for validation / submission later)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="w-full py-8 md:py-16">
      <div className="px-5 md:w-10/12 mx-auto relative">
        {/* Header Section */}
        <motion.div
          className="flex justify-between items-center relative"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-3xl md:text-5xl font-semibold">
            Let’s talk about a project, <br />
            collaboration or an idea
          </div>

          {/* Animated Icon - Desktop only */}
          <div className="relative hidden md:block">
            <Image
              src="/icons/arrowBtn.png"
              alt="Rotating Arrow"
              width={180}
              height={180}
              className="mt-10 animate-[spin_16s_linear_infinite]"
            />
            <Image
              src="/icons/circle.png"
              alt="Center Circle"
              width={90}
              height={90}
              className="mt-10 absolute bottom-[2.6rem] left-[2.8rem]"
            />
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="mt-16 flex flex-col items-end">
            {/* Social Media Links */}
            <div className="text-[#10171E] text-lg md:text-2xl flex gap-8 md:gap-16 md:mb-8 mb-4 pr-16">
              {socialLinks.map((link) => (
                <Link key={link.name} href={link.href}>
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Contact Image */}
            <Image src="/assets/contact.svg" alt="Contact" width={800} height={600} />
          </div>

          {/* Contact Form Box */}
          <motion.div
            className="bg-[#10171E] p-8 py-10 rounded-xl z-20 md:w-[30rem] md:absolute top-1 mt-8 md:mt-0"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <h2 className="text-white text-3xl mb-7">Contact Form</h2>

            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              className="bg-[#1E2A37] px-3 py-2 rounded-md w-full text-[#7D858E] mb-5"
            />

            <div className="flex gap-4">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="bg-[#1E2A37] px-3 py-2 rounded-md w-full text-[#7D858E]"
              />
              <input
                type="number"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                className="bg-[#1E2A37] px-3 py-2 rounded-md w-full text-[#7D858E]"
              />
            </div>

            <textarea
              name="message"
              placeholder="Message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              className="bg-[#1E2A37] px-3 py-2 rounded-md w-full text-[#7D858E] mt-5"
            />

            <button className="mt-5 rounded-full px-8 py-3 bg-[#96DD7C] text-[#10171E] font-semibold">
              Submit Now
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactUs;
