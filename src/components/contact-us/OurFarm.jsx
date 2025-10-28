import { CiLocationOn } from "react-icons/ci";
import React from 'react'

const OurFarm = () => {
  return (
    <div className='w-full py-12 md:py-20 '>
      <div className="md:w-11/12 px-5 mx-auto bg-[url('/assets/contact3.svg')] md:bg-[url('/assets/contact2.svg')] rounded-4xl bg-no-repeat bg-cover bg-center flex items-center justify-end py-10">
        <div className="bg-white rounded-3xl p-5 md:px-10 md:py-12 md:mr-20 md:w-1/3">
            <p className='text-[#96DD7C] text-xl'>Location</p>
            <h2 className='mb-4 text-3xl text-[#274C5B] font-semibold'>Our Farms</h2>
            <p className='test-sm md:text-base text-[#666]'>
                Lorem ipsum dolor sit amet consectetur. Tempor et at augue felis integer mauris arcu fringilla. Ut est scelerisque consectetur in.
            </p>

            <div className="mt-3 flex gap-2">
                <div><CiLocationOn className="text-[#96DD7C] text-5xl" /></div>
                <div className="text-[#274C5B]">
                    <p className="font-semibold">New York, USA:</p>
                    <p className="text-[#666]"> 299 Park Avenue New York,</p>
                    <p className="text-[#666]">New York 10171</p>
                </div>
            </div>
            <div className="mt-5 flex gap-2">
                <div><CiLocationOn className="text-[#96DD7C] text-5xl" /></div>
                <div className="text-[#274C5B]">
                    <p className="font-semibold">NLondon, UK:</p>
                    <p className="text-[#666]"> 30 Stamford Street,</p>
                    <p className="text-[#666]">London SE1 9LQ</p>
                </div>
            </div>
        </div>
      </div>

    </div>
  )
}

export default OurFarm
