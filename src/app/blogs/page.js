import Articles from '@/components/blogs/Articles'
import Header from '@/components/blogs/Header'
import React from 'react'

const page = () => {
  return (
    <div className='bg-[#f8f8f0] overflow-x-hidden'>
      <Header />
      <Articles />
    </div>
  )
}

export default page
