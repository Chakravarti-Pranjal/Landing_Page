"use client";
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";

const partnersData = [
  { id: 1, src: '/assets/partner1.png', alt: 'Partner 1' },
  { id: 2, src: '/assets/partner2.png', alt: 'Partner 2' },
  { id: 3, src: '/assets/partner3.png', alt: 'Partner 3' },
  { id: 4, src: '/assets/partner4.png', alt: 'Partner 4' },
  { id: 5, src: '/assets/partner5.png', alt: 'Partner 5' },
  { id: 6, src: '/assets/partner6.png', alt: 'Partner 6' },
  { id: 7, src: '/assets/partner7.png', alt: 'Partner 7' },
  { id: 8, src: '/assets/partner8.png', alt: 'Partner 8' },
];

const Partners = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className='w-full py-14 md:py-28 bg-[#F8F8F0]'>
      <div className="px-5 md:w-11/12 mx-auto">
        <h1 className='text-3xl md:text-5xl md:text-center'>
          We're thrilled to partner with some of the big
        </h1>

        <div className={`mt-10 md:mt-16 bg-white ${isMobile ? "p-4" : "p-8"}`}>
          {isMobile ? (
            <Swiper
              spaceBetween={20}
              slidesPerView={1}
              modules={[Autoplay, Navigation]}
              loop={true}
              autoplay={{ delay: 2000, disableOnInteraction: false }}
            >
              {partnersData.map((partner) => (
                <SwiperSlide key={partner.id}>
                  <div className='flex justify-center items-center'>
                    <Image
                      src={partner.src}
                      alt={partner.alt}
                      height={200}
                      width={300}
                      className='grayscale hover:grayscale-0 transition scale-150 duration-300 ease-in-out'
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className='grid grid-cols-1 md:grid-cols-4 gap-10'>
              {partnersData.map((partner) => (
                <div key={partner.id} className='flex justify-center items-center hover:bg-green-300 hover:shadow-2xl'>
                  <Image
                    src={partner.src}
                    alt={partner.alt}
                    height={200}
                    width={300}
                    className='grayscale hover:grayscale-0 transition duration-300 ease-in-out'
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Partners;
