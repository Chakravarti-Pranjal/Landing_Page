'use client';

import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Autoplay } from 'swiper/modules';
import useWindowSize from '@/hooks/useWindowSize';

// Service data
const serviceData = [
  {
    id: 1,
    icon: '/assets/services/icon1.png',
    title: 'Branding & Logo Design',
    description: 'Lorem ipsum dolor sit amet consectetur. Augue netus blandit volutpat sit volutpat eu lacus accumsan suspendisse.',
    detailText: 'Branding & Logo: Lorem ipsum dolor sit amet consectetur...',
    image1: '/assets/services/service1.svg',
    image2: '/assets/services/service2.svg'
  },
  {
    id: 2,
    icon: '/assets/services/icon2.png',
    title: 'Social Media Post Design',
    description: 'Lorem ipsum dolor sit amet consectetur. Augue netus blandit volutpat sit volutpat eu lacus accumsan suspendisse.',
    detailText: 'Social Media Design: Lorem ipsum dolor sit amet consectetur...',
    image1: '/assets/services/service2.svg',
    image2: '/assets/services/service1.svg'
  },
  {
    id: 3,
    icon: '/assets/services/icon2.png',
    title: 'Flyer Design',
    description: 'Lorem ipsum dolor sit amet consectetur. Augue netus blandit volutpat sit volutpat eu lacus accumsan suspendisse.',
    detailText: 'Flyer Design: Lorem ipsum dolor sit amet consectetur...',
    image1: '/assets/services/service1.svg',
    image2: '/assets/services/service2.svg'
  },
  {
    id: 4,
    icon: '/assets/services/icon3.png',
    title: 'Mock-up Design',
    description: 'Lorem ipsum dolor sit amet consectetur. Augue netus blandit volutpat sit volutpat eu lacus accumsan suspendisse.',
    detailText: 'Mock-up Design: Lorem ipsum dolor sit amet consectetur...',
    image1: '/assets/services/service1.svg',
    image2: '/assets/services/service2.svg'
  },
  {
    id: 5,
    icon: '/assets/services/icon4.png',
    title: 'Box Design',
    description: 'Lorem ipsum dolor sit amet consectetur. Augue netus blandit volutpat sit volutpat eu lacus accumsan suspendisse.',
    detailText: 'Box Design: Lorem ipsum dolor sit amet consectetur...',
    image1: '/assets/services/service1.svg',
    image2: '/assets/services/service2.svg'
  },
  {
    id: 6,
    icon: '/assets/services/icon5.png',
    title: 'Brochure Design',
    description: 'Lorem ipsum dolor sit amet consectetur. Augue netus blandit volutpat sit volutpat eu lacus accumsan suspendisse.',
    detailText: 'Brochure Design: Lorem ipsum dolor sit amet consectetur...',
    image1: '/assets/services/service1.svg',
    image2: '/assets/services/service2.svg'
  },
  {
    id: 7,
    icon: '/assets/services/icon6.png',
    title: 'Brochure Card Design',
    description: 'Lorem ipsum dolor sit amet consectetur. Augue netus blandit volutpat sit volutpat eu lacus accumsan suspendisse.',
    detailText: 'Brochure Card Design: Lorem ipsum dolor sit amet consectetur...',
    image1: '/assets/services/service1.svg',
    image2: '/assets/services/service2.svg'
  },
  {
    id: 8,
    icon: '/assets/services/icon4.png',
    title: 'Festival Poster Design',
    description: 'Lorem ipsum dolor sit amet consectetur. Augue netus blandit volutpat sit volutpat eu lacus accumsan suspendisse.',
    detailText: 'Festival Poster Design: Lorem ipsum dolor sit amet consectetur...',
    image1: '/assets/services/service1.svg',
    image2: '/assets/services/service2.svg'
  },
  {
    id: 9,
    icon: '/assets/services/icon5.png',
    title: 'UI/UX Designer',
    description: 'Lorem ipsum dolor sit amet consectetur. Augue netus blandit volutpat sit volutpat eu lacus accumsan suspendisse.',
    detailText: 'UI/UX Designer: Lorem ipsum dolor sit amet consectetur...',
    image1: '/assets/services/service1.svg',
    image2: '/assets/services/service2.svg'
  },
];


const Services = () => {
  const [selectedService, setSelectedService] = useState(null);
  const { width } = useWindowSize();

  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;

  const handleCardClick = (item) => {
    setSelectedService(item.id === selectedService?.id ? null : item);
  };

  const getRows = () => {
    const chunkSize = isTablet ? 2 : 3;
    const chunks = [];
    for (let i = 0; i < serviceData.length; i += chunkSize) {
      chunks.push(serviceData.slice(i, i + chunkSize));
    }
    return chunks;
  };

  return (
    <div className="w-full bg-[#f8f8f0] py-12 ">
      <div className="md:w-11/12 mx-auto px-5 relative">
        <div className="hidden md:block absolute right-0 -top-32">
          <Image src="/icons/blocks.svg" alt="solutions" width={100} height={100} className="w-20 h-20" />
        </div>

        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {isMobile ? (
            <Swiper
              modules={[Autoplay]}
              spaceBetween={20}
              slidesPerView={1}
              loop={true}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
            >
              {serviceData.map((item) => (
                <SwiperSlide key={item.id}>
                  <Card item={item} isActive={selectedService?.id === item.id} onClick={() => handleCardClick(item)} />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="flex flex-col gap-8">
              {getRows().map((row, rowIndex) => (
                <div key={rowIndex} className={`grid gap-5 ${isTablet ? 'grid-cols-2' : 'grid-cols-3'}`}>
                  {row.map((item) => (
                    <Card key={item.id} item={item} isActive={selectedService?.id === item.id} onClick={() => handleCardClick(item)} />
                  ))}

                  {selectedService && row.some(service => service.id === selectedService.id) && (
                    <div className="col-span-full">
                      <motion.div
                        key={selectedService.id}
                        className="flex flex-col md:flex-row gap-14 md:mt-6"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                      >
                        <div>
                          <p className="text-lg text-[#5F6D7E] mb-4 leading-relaxed">
                            {selectedService.detailText}
                            <br className="hidden md:block" />
                            Augue netus blandit volutpat sit volutpat eu lacus accumsan suspendisse.
                            <br className="hidden md:block" />
                            At volutpat id mollis in est neque ornare. Aliquet viverra purus elit magnis euismod.
                          </p>
                          <Image src={selectedService.image1} alt="service detail 1" width={580} height={500} />
                        </div>

                        <div className="hidden md:block">
                          <Image src={selectedService.image2} alt="service detail 2" width={550} height={500} />
                          <p className="text-lg text-[#5F6D7E] mt-4 leading-relaxed">
                            Lorem ipsum dolor sit amet consectetur. Augue netus blandit volutpat sit volutpat eu lacus accumsan suspendisse.
                          </p>
                        </div>
                      </motion.div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

const Card = ({ item, isActive, onClick }) => (
  <div
    onClick={onClick}
    className={`cursor-pointer relative bg-[url('/assets/services/shape2.svg')] bg-cover bg-no-repeat bg-center w-full h-[300px] p-8 flex flex-col justify-start transition-all duration-300`}
  >
    <div className={`${isActive ? 'bg-green-500' : 'bg-black'} flex items-center justify-center rounded-full p-2 w-20 h-20`}>
      <Image src={item.icon} alt="icon" width={40} height={40} className="object-contain" />
    </div>
    <div className="mt-12">
      <h3 className="text-xl font-semibold text-[#1E1E1E]">{item.title}</h3>
      <p className="text-sm text-[#5F6D7E] mt-2 leading-relaxed">{item.description}</p>
    </div>
  </div>
);

export default Services;
