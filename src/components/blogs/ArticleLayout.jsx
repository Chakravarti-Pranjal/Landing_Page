"use client"
import Image from 'next/image'
import { useRouter } from 'next/navigation'


const ArticleLayout = ({heading, img1, img2, style, id}) => {
    const router = useRouter()

  return (
    <div className='w-full py-10 ' onClick={()=>router.push(`/blogs/${id}`)}>
          <div className="px-5 md:w-11/12 mx-auto md:px-8">
                <div className="flex flex-col md:flex-row justify-between">
                <div className='text-3xl md:text-5xl '>
                    {heading}
                </div>
                <div className='md:hidden'>
                    <p className='text-[#666666] text-sm mt-5 md:mt-0 md:text-lg '>
                        Lorem ipsum dolor sit amet consectetur. Augue netus <br />
                        blandit volutpat sit volutpat eu lacus.
                    </p>
                    <button className='bg-[#96DD7C] px-10 py-3 rounded-full mt-6 cursor-pointer'>
                        More Articles
                    </button>
                </div>
            </div>
    
            <div className='mt-12 flex flex-col gap-16 md:flex-row md:gap-8 '>
                <div>
                    <div className='relative'>
                        <Image src={img1} alt='article' width={650} height={400}  />
                        <Image src='/icons/circle.png' alt='hero' width={62} height={62} className='mt-10 absolute -bottom-2 right-0  md:bottom-7.5 md:right-[1.8rem] cursor-pointer'  />
                    </div>
                   <div className='bg-[#EFEFDD] px-2 py-2 rounded-full flex items-center gap-4 w-56 mt-5'>
                    <p className='bg-[#96DD7C] px-5 py-2 rounded-full'>News</p>
                    <p>8min, Read</p>
                   </div>

                   <div className='mt-6'>
                    <p className='text-2xl text-[#1D1D1D]'>
                        Images, info graphics, and videos can help <br />
                        break up your text and make..
                    </p>

                    <div className="flex items-center gap-5 mt-5">
                        <Image src='/assets/article3.png' alt='article' width={60} height={60}  />
                        <div>
                            <h3 className="text-lg">
                                Mayank Dixit
                            </h3>
                            <p className='text-[#666666] text-sm'>15 October 2024</p>
                        </div>
                    </div>
                   </div>
                </div>

                <div>
                    <div className="relative">
                        <Image src={img2} alt='article' width={480} height={400}  />
                         <Image src='/icons/circle.png' alt='hero' width={62} height={62} className='mt-10 absolute bottom-7 md:bottom-7.5 right-[1.2rem] md:right-[1.8rem] cursor-pointer'  />
                    </div>
                   <div className='bg-[#EFEFDD] px-2 py-2 rounded-full flex items-center gap-4 w-56 mt-5'>
                    <p className='bg-[#96DD7C] px-5 py-2 rounded-full'>News</p>
                    <p>8min, Read</p>
                   </div>

                   <div className='mt-6'>
                    <p className='text-2xl text-[#1D1D1D]'>
                        Images, info graphics, and videos can  <br />
                        help break up your text and make..
                    </p> 

                    <div className="flex items-center gap-5 mt-5">
                        <Image src='/assets/article4.png' alt='article' width={60} height={60}  />
                        <div>
                            <h3 className="text-lg">
                               Kunal Singh
                            </h3>
                            <p className='text-[#666666] text-sm'>25 August 2024</p>
                        </div>
                    </div>
                   </div>
                </div>

            </div>

            <hr className={`w-full py-0.5 bg-[#DEDED2]/20 border-none mt-20 ${style}`} />
 
          </div>
        </div>
  )
}

export default ArticleLayout
