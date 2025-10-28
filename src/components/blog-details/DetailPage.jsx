'use client'

import { CalendarDays, Eye, FacebookIcon, Instagram, Linkedin, Twitter } from 'lucide-react';
import { TbShare3 } from "react-icons/tb";
import Image from 'next/image';
import React from 'react';
import CommentForm from './CommentForm';
import Link from 'next/link';
import SideBlogs from './SideBlogs';

const blogData = {
 title: [
    "Images, info graphics, and",
    <br key="br-1" className="hidden md:block" />,
    "videos can help break up your",
    <br key="br-2" className="hidden md:block" />,
    "text and make.."
  ],
  category: "News",
  readTime: "8min, Read",
  date: "15 October 2024",
  views: 4541,
  shares: 541,
  image: "/assets/blogs/detail.svg",
  author: {
    name: "Mayank Dixit",
    avatar: "/assets/article3.png",
    date: "15 October 2024"
  },
  contentSections: [
    {
      heading: "",
      content: "Lorem ipsum dolor sit amet consectetur. Sollicitudin dictum nullam sed ornare. Ullamcorper aliquam adipiscing duis. Lorem ipsum dolor sit amet consectetur. Sollicitudin dictum nullam sed ornare. Ullamcorper aliquam adipiscing duis."
    },
    {
      heading: "To convert them into leads and customers",
      content: "Lorem ipsum dolor sit amet consectetur. Id interdum tristique fringilla sem ipsum congue tempus mauris eget. Lorem dui diam molestie nullam iaculis..."
    },
    {
      heading: "The Digital Service For All",
      content: "Lorem ipsum dolor sit amet consectetur. Cursus scelerisque libero urna cursus in dolor non id..."
    }
  ],
  listItems: [
    "Listen to what they say about you",
    "Randomised words which.",
    "Internet tend to repeat predefined chunks"
  ],
  quote: "Lorem ipsum dolor sit amet consectetur. Consectetur id erat blandit in elit quis sollicitudin vitae turpis. Leo facilisi id vitae ut duis...",
  paragraphs: [
    "Make real time a work improvements",
    "Lorem ipsum dolor sit amet consectetur. Hendrerit elit tortor vitae tempus imperdiet...",
    "Lorem ipsum dolor sit amet consectetur. Elementum semper vitae aliquet...",
    "Lorem ipsum dolor sit amet consectetur. Non risus pellentesque velit.",
    "Lorem ipsum dolor sit amet consectetur. Quis nec ut volutpat sem diam diam...",
    "Lorem ipsum dolor sit amet consectetur. Aliquam feugiat pharetra velit maecenas massa..."
  ]
};

const DetailPage = () => {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: blogData.title,
        text: 'Check out this article!',
        url: window.location.href,
      })
      .then(() => console.log('Shared successfully'))
      .catch((err) => console.error('Share failed:', err));
    } else {
      alert('Web Share API is not supported in your browser.');
    }
  };

  return (
    <div className='w-full'>
      <div className="w-full md:w-11/12 mx-auto px-5 mt-16 md:mt-2">
        <div className='relative'>
          <h2 className="md:absolute md:-top-10 text-2xl md:text-[3.2rem]">
            {blogData.title}
          </h2>

          <Image src={blogData.image} alt='blog' width={2000} height={300} />
        </div>

        <div className='flex flex-col mt-2 gap-5 md:flex-row md:justify-between'>
          <div className='bg-[#EFEFDD] px-2 py-2 rounded-full flex items-center gap-4 w-56 mt-5'>
            <p className='bg-[#96DD7C] px-5 py-2 rounded-full'>{blogData.category}</p>
            <p>{blogData.readTime}</p>
          </div>

          <div className='flex text-sm md:text-base flex-wrap gap-2 items-center text-[#666666]'>
            <p className='flex gap-2 border-r pr-3'><CalendarDays /> {blogData.date}</p>
            <p className='flex gap-2 border-r px-3'><Eye /> View {blogData.views}</p>
            <p onClick={handleShare} className='cursor-pointer flex gap-2 pl-3'>
              <TbShare3 className='text-xl' /> Share {blogData.shares}
            </p>
          </div>
        </div>

        {/* Author Info */}
        <div className='text-[#666] my-10'>
          <p className='md:text-[1.55rem]'>{blogData.contentSections[0].content}</p>
          <div className="flex items-center gap-5 mt-8">
            <Image src={blogData.author.avatar} alt='author' width={60} height={60} />
            <div>
              <h3 className="text-lg">{blogData.author.name}</h3>
              <p className='text-[#666666] text-sm'>{blogData.author.date}</p>
            </div>
          </div>
        </div>

        <div className='my-10 flex gap-2 w-full'>
          {/* Main content */}
          <div className='w-full md:w-4/6 text-[#666]'>
            {blogData.contentSections.slice(1).map((section, i) => (
              <div key={i} className='my-10'>
                <h2 className="text-xl md:text-3xl text-[#2D3748] font-semibold mb-3">{section.heading}</h2>
                <p className='md:text-[20px]'>{section.content}</p>
              </div>
            ))}

            <ul className='flex flex-col gap-6 md:text-xl list-disc list-inside my-10'>
              {blogData.listItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <div className="bg-[#E9E9DB] py-20 px-10 rounded-3xl text-center flex flex-col items-center justify-center">
              <Image src='/icons/test.svg' alt='icon' width={100} height={100} />
              <p className='text-[#666666] mt-6 md:text-[1.4rem]'>{blogData.quote}</p>
            </div>

            <div className="my-10 flex flex-col gap-5 md:text-[1.4rem]">
              {blogData.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className='flex flex-row gap-5 justify-between md:items-center'>
              <h2 className="text-xl md:text-4xl text-[#303030] font-semibold">Share</h2>
              <div className='flex gap-6 text-xl'>
                <Link href='/'><FacebookIcon /></Link>
                <Link href='/'><Twitter /></Link>
                <Link href='/'><Linkedin /></Link>
                <Link href='/'><Instagram /></Link>
              </div>
            </div>

            <CommentForm />
          </div>

          {/* Side blogs */}
          <div className='hidden md:block md:w-2/6 text-[#666]'>
            <SideBlogs />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
