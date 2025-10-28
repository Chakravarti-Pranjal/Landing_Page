import Image from 'next/image'
import React from 'react'

const Experts = () => {
  return (
    
    <div className='w-full md:py-28'>
      <div className="w-full py-16  md:w-11/12 mx-auto flex flex-col gap-10 md:flex-row items-center justify-center  px-5 relative">
        <div>
            <h2 className='text-[2.05rem] mb-8 text-[#2F2F2F]'>
                Become a part of our big family to <br className="hidden md:block" />
                inspire and get inspired by <br className="hidden md:block" />
                professional experts.
            </h2>
            <div className='flex gap-3 md:gap-6'>
                <Image src='/assets/career2.svg' alt='career' width={580} height={350} className=' w-[11.5rem] md:w-[580px]' />
                <Image src='/assets/career1.svg' alt='career' width={580} height={350} className='md:hidden w-[11.5rem]' />
            </div>
        </div>
        <div className='relative'>
            <Image src='/assets/career1.svg' alt='career' width={580} height={350} className='hidden md:block' />

            {/* Circular arrow container */}
                    <div className='absolute top-5 right-10 md:top-0 md:left-0 z-10'>
                      <div className='relative'>
                        <Image
                          src='/icons/arrowBtn.png'
                          alt='hero'
                          width={90}
                          height={90}
                          className='animate-[spin_8s_linear_infinite] w-[90px] h-[90px] md:w-[150px] md:h-[150px]'
                        />
                        <Image
                          src='/icons/circle.png'
                          alt='hero'
                          width={45}
                          height={45}
                          className='absolute bottom-[1.48rem] left-[1.45rem] md:bottom-[2.4rem] md:left-[2.4rem] w-[45px] h-[45px] md:w-[75px] md:h-[75px]'
                        />
                      </div>
                    </div>
        </div>
      </div>
    </div>
  )
}

export default Experts
