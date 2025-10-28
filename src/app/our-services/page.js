import Counts from "@/components/Counts"
import Partners from "@/components/Partners"
import Header from "@/components/our-services/Header"
import Services from "@/components/our-services/Services"

const page = () => {
  return (
    <div className='overflow-x-hidden'>
      <Header />
      <Services/>
      <Counts />
      <Partners />
    </div>
  )
}

export default page
