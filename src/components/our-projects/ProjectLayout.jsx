import Image from 'next/image'
import React from 'react'

const ProjectLayout = ({title, img1, img2, style}) => {
  return (
    <div className='w-full md:py-10'>
            <div className='flex flex-col gap-16 md:flex-row md:gap-10'>
                <div>
                    <h2 className="text-4xl mb-6">{title}</h2>
                    <div className="relative">
                        <Image src={img1} alt='article' width={350} height={400}  />
                    </div>
                    <p className="mt-6 text-lg text-[#666]">
                        Lorem ipsum dolor sit amet consectetur. <br className="hidden md:block" />
                        netus blandit volutpat sit volutpat eu  <br className="hidden md:block" />
                        suspendisse. At volutpat id mollis in   <br className="hidden md:block" />
                        Aliquet viverra purus.
                    </p>
                </div>        
            
                <div>
                    <div className='relative'>
                            <Image src={img2} alt='article' width={780} height={400}  />
                            <Image src='/icons/circle.png' alt='hero' width={62} height={62} className='mt-10 absolute bottom-0.5  md:bottom-1 right-[1rem] md:right-[2.5rem] cursor-pointer w-10 h-10 md:w-20 md:h-20'  />
                    </div>
                </div>
    
            </div>

        <hr className={`w-full py-0.5 bg-[#DEDED2]/20 border-none my-10 md:my-20 ${style}`} />

    </div>
  )
}

export default ProjectLayout
