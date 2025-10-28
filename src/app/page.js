import React from 'react'
import Header from '@/components/Home/Header'
import Solutions from '@/components/Home/Solutions'
import Services from '@/components/Home/Services'
import Counts from '@/components/Counts'
import WorkProcess from '@/components/Home/WorkProcess'
import Partners from '@/components/Partners'
import Testimonial from '@/components/Home/Testimonial'
import Articles from '@/components/Home/Articles'
import ContactUs from '@/components/ContactUs'
import Footer from '@/components/Footer'

const page = () => {
  return (
    <div className='overflow-x-hidden'>
       <Header /> 
       <Solutions />
       <Services />
       <Counts />
       <WorkProcess />
       <Partners />
       <Testimonial />
       <Articles />
       <ContactUs />
    </div>
  )
}

export default page
