'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Articles = () => {
  const router = useRouter();
  const [position, setPosition] = useState(0); // For progress bar step (0, 1, 2)

  // Auto-progress every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setPosition((prev) => (prev + 1) % 3); // Loop through 3 positions
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full py-10 md:py-20">
      <div className="px-5 md:w-11/12 mx-auto md:px-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start">
          <motion.h2
            className="text-3xl md:text-5xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Our Recent News & <br />
            Articles
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-[#666666] text-sm mt-5 md:mt-0 md:text-lg">
              Lorem ipsum dolor sit amet consectetur. Augue netus <br />
              blandit volutpat sit volutpat eu lacus.
            </p>
            <button
              onClick={() => router.push('/blogs')}
              className="bg-[#96DD7C] px-10 py-3 rounded-full mt-6 cursor-pointer"
            >
              More Articles
            </button>
          </motion.div>
        </div>

        {/* Article Cards */}
        <div className="mt-16 flex flex-col md:flex-row gap-8">
          {/* Article Card 1 */}
          <motion.div
            onClick={() => router.push(`/blogs/5`)}
            whileHover={{ scale: 1.02 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="cursor-pointer"
          >
            <div className="relative">
              <Image src="/assets/article1.svg" alt="article" width={650} height={400} />
              <Image
                src="/icons/circle.png"
                alt="hero"
                width={62}
                height={62}
                className="absolute bottom-1.5 md:bottom-7.5 right-[0.1rem] md:right-[1.8rem]"
              />
            </div>
            <div className="bg-[#EFEFDD] px-2 py-2 rounded-full flex items-center gap-4 w-56 mt-5">
              <p className="bg-[#96DD7C] px-5 py-2 rounded-full">News</p>
              <p>8min, Read</p>
            </div>
            <div className="mt-6">
              <p className="text-2xl text-[#1D1D1D]">
                Images, info graphics, and videos can help <br />
                break up your text and make..
              </p>
              <div className="flex items-center gap-5 mt-5">
                <Image src="/assets/article3.png" alt="author" width={60} height={60} />
                <div>
                  <h3 className="text-lg">Mayank Dixit</h3>
                  <p className="text-[#666666] text-sm">15 October 2024</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Article Card 2 */}
          <motion.div
            onClick={() => router.push(`/blogs/6`)}
            whileHover={{ scale: 1.02 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="cursor-pointer"
          >
            <div className="relative">
              <Image src="/assets/article2.svg" alt="article" width={480} height={400} />
              <Image
                src="/icons/circle.png"
                alt="hero"
                width={62}
                height={62}
                className="absolute bottom-7 right-[1.2rem] md:right-[1.8rem]"
              />
            </div>
            <div className="bg-[#EFEFDD] px-2 py-2 rounded-full flex items-center gap-4 w-56 mt-5">
              <p className="bg-[#96DD7C] px-5 py-2 rounded-full">News</p>
              <p>8min, Read</p>
            </div>
            <div className="mt-6">
              <p className="text-2xl text-[#1D1D1D]">
                Images, info graphics, and videos can <br />
                help break up your text and make..
              </p>
              <div className="flex items-center gap-5 mt-5">
                <Image src="/assets/article4.png" alt="author" width={60} height={60} />
                <div>
                  <h3 className="text-lg">Kunal Singh</h3>
                  <p className="text-[#666666] text-sm">25 August 2024</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Progress Bar (for auto-slide) */}
        <div className="mt-16 w-full hidden md:block">
          <div className="w-8/12 mx-auto bg-gray-200 py-0.5 relative h-2 overflow-hidden rounded-full">
            <div
              className="absolute top-0 left-0 h-full bg-[#96DD7C] rounded-full transition-transform duration-500"
              style={{
                width: '33.3333%',
                transform: `translateX(${position * 100}%)`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Articles;
