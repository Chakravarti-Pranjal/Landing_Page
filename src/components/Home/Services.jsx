'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import { Navigation, Autoplay } from 'swiper/modules'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

const service = [
  {
    id: 1,
    src: '/assets/service1.svg',
    title: (
      <>
        Branding & <br /> Logo Design
      </>
    ),
  },
  {
    id: 2,
    src: '/assets/service2.svg',
    title: (
      <>
        Social Media <br /> Design
      </>
    ),
  },
  {
    id: 3,
    src: '/assets/service3.svg',
    title: (
      <>
        Flyer <br /> Design
      </>
    ),
  },
  {
    id: 3,
    src: '/assets/service3.svg',
    title: (
      <>
        Box <br /> Design
      </>
    ),
  },
]

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (custom) => ({
    opacity: 1,
    y: 0,
    transition: { delay: custom * 0.2, duration: 0.6, ease: 'easeOut' }
  }),
}

const Services = () => {
  const router = useRouter()
  const [position, setPosition] = useState(1)

  // Update indicator every 4 seconds
  React.useEffect(() => {
    const interval = setInterval(() => {
      setPosition((prev) => (prev + 1) % service.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className='w-full py-14 md:py-20'>
      <div className='px-6 md:px-0 md:w-10/12 mx-auto'>

        {/* Header */}
        <motion.div
          className='flex flex-col md:flex-row justify-between items-start'
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          custom={1}
        >
          <h2 className='text-3xl md:text-5xl font-semibold'>
            Explore unique Digital <br /> Services
          </h2>
          <div className='mt-3 md:mt-0'>
            <p className='text-[#666666] text-sm md:text-lg leading-relaxed'>
              Lorem ipsum dolor sit amet consectetur. Augue netus <br />
              blandit volutpat sit volutpat eu lacus.
            </p>
            <button
              onClick={() => router.push('/our-services')}
              className='bg-[#96DD7C] px-10 py-3 rounded-full mt-6'
            >
              View More
            </button>
          </div>
        </motion.div>

        {/* Swiper Section */}
        <motion.div
          className='mt-16'
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          custom={2}
        >
          <Swiper
            modules={[Autoplay, Navigation]}
            loop
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            spaceBetween={20}
            breakpoints={{
              0: { slidesPerView: 1 },
              1024: { slidesPerView: 3 },
            }}
            onSlideChange={(swiper) => {
              // For 3 indicators, set position to 0, 1, or 2
              const totalIndicators = 3;
              const index = swiper.realIndex % totalIndicators;
              setPosition(index);
            }}
          >
            {service.map((item, idx) => (
              <SwiperSlide key={item.id}>
                <motion.div
                  className='relative'
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  custom={3 + idx}
                >
                  <Image src={item.src} alt='service' width={360} height={400} />
                  <p className='absolute text-white text-2xl bottom-6 left-10'>
                    {item.title}
                  </p>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* Progress Indicator Section */}
        <motion.div
          className='mt-16 w-full'>
          <div className="w-8/12 mx-auto bg-gray-200 py-0.5 relative h-2 overflow-hidden rounded-full">
            <div
              className='absolute top-0 left-0 h-full bg-[#96DD7C] rounded-full transition-transform duration-500'
              style={{
                width: '33.3333%', // 100% / 3 indicators
                transform: `translateX(${position * 100}%)`,
              }}
            />
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default Services
