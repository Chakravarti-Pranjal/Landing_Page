import Experts from '@/components/careers/Experts'
import Header from '@/components/careers/Header'
import Jobs from '@/components/careers/Jobs'
import React from 'react'

const page = () => {
  return (
    <div className='bg-[#f8f8f0]'>
      <Header />
      <Experts />
      <Jobs />
    </div>
  )
}

export default page
