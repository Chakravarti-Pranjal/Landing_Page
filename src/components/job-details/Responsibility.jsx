import { Check } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const Responsibility = () => {
  return (
    <div className='w-full py-22'>
      <div className="w-full md:w-11/12 mx-auto flex flex-col items-center justify-center  px-5 relative">
        <div className='flex flex-col md:flex-row gap-10 md:gap-20 md:justify-between'>
            <div>
                <h1 className="text-3xl md:text-5xl text-[#242331]">
                    Job Responsibilities
                </h1>
                <p className="mt-6 mb-8 text-[#808080] md:text-lg">
                    Lorem Ipsum is simply dummy text of the printing and typesetting <br className="hidden md:block" />
                     industry. Lorem Ipsum been the industry's standard dummy text ever <br className="hidden md:block" />
                    since the 1500s, when an unknown printegalley of type
                </p>

                <div className='flex flex-col gap-4 text-[#666] md:text-lg'>
                   <div className='flex gap-2'>
                     <Check /><span>Listen to what they say about you</span>
                   </div>
                    <div className='flex gap-2'>
                        <Check /><span>Randomised words which.</span>
                    </div>
                    <div className='flex gap-2'>
                        <Check /><span> Internet tend to repeat predefined chunks</span>
                    </div>
                    <div className='flex gap-2'>
                        <Check /><span> Automate multiple scenarios </span>
                    </div>
                </div>

                <p className='text-[#808080] my-6 md:text-lg'>
                    Lorem Ipsum is simply dummy text of the printing and typesetting <br className="hidden md:block" />
                    industry. Lorem Ipsum been the industry's standard dummy 
                </p>
            </div>

            {/*Job CArd */}
            <div className="bg-white p-5 md:px-14 md:py-10 rounded-3xl">
                <h2 className="text-4xl">Apply Today</h2>
                <p className="mt-5 mb-6 text-[#808080]">
                    Lorem Ipsum is simply dummy text of <br className="hidden md:block" />
                     the printing and typesetting industry. Lorem <br className="hidden md:block" /> 
                      Ipsum been  standard dummy .
                </p>

                <div>
                    <h3 className="font-semibold text-[#242331]">
                        Job Type
                    </h3>
                    <p className="mt-4 mb-6 text-[#808080]">
                        Full-Time  |  Part-Time
                    </p>
                </div>
                <div>
                    <h3 className="font-semibold text-[#242331]">
                        Shift & Schedule
                    </h3>
                    <p className="mt-4 mb-6 text-[#808080]">
                        Morning Shift  |  Night Shift
                    </p>
                </div>
                <div>
                    <h3 className="font-semibold text-[#242331]">
                        Benefits
                    </h3>
                    <p className="mt-4 mb-6 text-[#808080]">
                        Pulled From the full job description
                    </p>
                </div>

                <button className="px-8 py-4 text-white bg-[#96DD7C] rounded-full">Apply Now</button>
            </div>
        </div>

        <Image src='/assets/job.svg' alt='job' width={1000} height={500} className="w-full mt-10 md:-mt-20" />

        <div>
            <h2 className="text-3xl md:text-5xl text-[#242331] mt-10 mb-6 md:mt-12 md:mb-10"> Job Requirements</h2>
            <p className='text-[#808080] md:text-xl '>
                Lorem ipsum dolor sit amet consectetur. Ut ultricies nibh ultrices nibh. Diam lectus sit sollicitudin sed lorem diam imperdiet. 
                Varius pellentesque at orci felis. Egestas rutrum nunc pharetra at. Mi a nibh est adipiscing viverra ut. Mattis sit mauris sit blandit 
                elit malesuada ac placerat. Pretium adipiscing quis orci non eget. Lorem quam orci at libero nisi habitasse odio.
                Volutpat tortor sagittis justo in vitae interdum ultrices morbi. Elementum turpis mauris congue malesuada pharetra lectus 
                vitae lectus. Quam interdum placerat pharetra netus sociis nisl ullamcorper lectus. Ornare odio justo sagittis eget sed commodo. 
                Auctor tincidunt egestas vestibulum ultrices posuere.
                Facilisis morbi pulvinar eu et amet mauris. Metus ultrices dolor massa mauris. Mi auctor volutpat non sollicitudin volutpat mattis 
                iaculis. Auctor enim commodo at sit. Gravida suspendisse diam laoreet posuere libero praesent morbi sit. Posuere massa sociis sit.
            </p>
        </div>
      </div>
    </div>
  )
}

export default Responsibility
