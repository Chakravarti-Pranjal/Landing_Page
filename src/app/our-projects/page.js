import ContactUs from '@/components/ContactUs'
import DesignerProjects from '@/components/our-projects/DesignerProjects'
import Header from '@/components/our-projects/Header'
import Projects from '@/components/our-projects/Projects'
import React from 'react'

const page = () => {
  return (
    <div className='overflow-x-hidden'>
      <Header />
      <DesignerProjects />
      <Projects />
      <ContactUs />
    </div>
  )
}

export default page
