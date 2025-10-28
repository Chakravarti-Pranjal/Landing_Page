import ContactDetails from '@/components/contact-us/ContactDetails'
import Form from '@/components/contact-us/Form'
import Header from '@/components/contact-us/Header'
import OurFarm from '@/components/contact-us/OurFarm'
import React from 'react'

const page = () => {
  return (
    <div className='bg-[#f8f8f0]'>
      <Header />
      <ContactDetails />
      <OurFarm />
      <Form />
    </div>
  )
}

export default page
