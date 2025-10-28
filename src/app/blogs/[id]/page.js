import DetailPage from '@/components/blog-details/DetailPage'
import Header from '@/components/blog-details/Header'
import ContactUs from '@/components/ContactUs'
import Articles from '@/components/Home/Articles'
import React from 'react'

const page = () => {
  return (
    <div className='bg-[#f8f8f0]'>
      <Header />
      <DetailPage />
      <Articles />
      <ContactUs />
    </div>
  )
}

export default page
