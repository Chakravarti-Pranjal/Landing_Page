import React from 'react'
import Navbar from '../Navbar'
import Hero from './Hero'
import Image from 'next/image'

const Header = () => {

  return (
    <div className='bg-[#f8f8f0] w-full h-[34rem] md:h-[48.5rem] pt-6 relative'>
        <Image src='/assets/hero1.svg' alt='hero' width={700} height={420} className='absolute top-0 right-0 z-0' />
        <Image src='/assets/hero2.svg' alt='hero' width={700} height={420} className='md:hidden absolute bottom-0 left-0 z-0' />
        <div className="absolute hidden md:block top-0 left-0 z-0 w-96 h-62 bg-[#f6f2e8] rounded-b-full " />

      <Navbar />
      <Hero />

      
    </div>
  )
}

export default Header
