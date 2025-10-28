import Header from '@/components/about-us/Header'
import Partners from '@/components/Partners'
import Testimonial from '@/components/Home/Testimonial'
import React from 'react'
import Company from '@/components/about-us/Company'
import Innovation from '@/components/about-us/Innovation'
import TeamReview from '@/components/about-us/TeamReview'

const page = () => {
  return (
    <div className='overflow-x-hidden'>
      <Header />
      <Company />
      <Innovation />
      <TeamReview />
      <Partners />
    </div>
  )
}

export default page
