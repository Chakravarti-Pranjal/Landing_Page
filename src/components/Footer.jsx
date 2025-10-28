"use client"
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation';
import { FaFacebookF, FaInstagram, FaPinterestP } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
    const router = useRouter()
  return (
    <div className='w-full bg-[#10171E] '>
      <div className="w-11/12   mx-auto  text-white px-5">
        <div className='grid grid-cols-1 md:grid-cols-3 gap-10 md:justify-between py-12'>
            {/* Left Side */}
            <div>
                <h1 className='text-4xl'>
                    Let's start <br /> working together <br /> get in touch!
                </h1>
                <p className='text-lg mt-10 mb-8'>We're hiring for multiple jobs role</p>

                <button onClick={()=> router.push('/careers')} className='bg-[#96DD7C] px-10 py-3 rounded-full cursor-pointer text-black'>Hiring Now</button>
            </div>

            {/* Middle Side */}
            <div>
                <h2 className="text-3xl">Contact Information</h2>
                <div className='mt-4 flex flex-col gap-3 '>
                    <div className='flex gap-3 items-center'>
                        <Image src='/icons/location.png' alt='location' width={25} height={25} className='w-6'  />
                        <p className='text-lg '>Israna, Panipat, Haryana</p>
                    </div>
                    <div className='flex gap-3 items-center'>
                        <Image src='/icons/phone.png' alt='location' width={25} height={25} className='w-6'  />
                        <p className='text-lg '>+91-9050 320230</p>
                    </div>
                    <div className='flex gap-3 items-center'>
                        <Image src='/icons/mail.png' alt='location' width={25} height={25} className='w-6'  />
                        <p className='text-lg '>support@gmail.com</p>
                    </div>
                    <div className='flex gap-3 items-center'>
                        <Image src='/icons/time.png' alt='location' width={25} height={25} className='w-6'  />
                        <p className='text-lg '>09:00AM - 06:00PM</p>
                    </div>
                </div>
            </div>

            {/* right Side */}
            <div>
                <h2 className="text-3xl">
                    Subscribe newsletter
                </h2>
                <p className="my-4">
                    The charms of pleasure of the pulesser <br />
                    empect moment by desire.
                </p>

                <input type="email" placeholder='Email' className='border-none outline-none bg-[#1E2A37] px-3 py-2 rounded-md w-80 text-[#7D858E] my-3' />
                <button className='bg-[#96DD7C] px-10 py-3 rounded-full cursor-pointer text-black'>Subscribe Now</button>
            </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between pb-4">
            <div className='mb-4 md:mb-0'>
                Copyright © 2025. Designed By Design Bazaar Agency Team.
            </div>
            <div className='flex flex-col md:flex-row  gap-4 md:items-center'>
                <div className='order-2 md:order-1'>
                    <Link href={'/'} className='px-4 text-[#495056]'>Privacy Policy</Link>
                <Link href={'/'} className='px-4 text-[#495056]'>Terms & Condition</Link>
                </div>
                <div className='flex gap-4 order-1 md:order-2'>
                    <FaFacebookF />
                    <FaInstagram />
                    <FaXTwitter />
                    <FaPinterestP />

                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
