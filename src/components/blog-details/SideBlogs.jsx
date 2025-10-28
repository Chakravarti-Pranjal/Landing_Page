import { Search } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

const recentPosts = [
  {
    img: '/assets/blogs/post1.png',
    title: 'Lorem ipsum dolor sit amet consectetur.',
    date: 'May 02, 2024',
    readTime: '3 min read',
  },
  {
    img: '/assets/blogs/post2.svg',
    title: 'Lorem ipsum dolor sit amet consectetur.',
    date: 'May 02, 2024',
    readTime: '3 min read',
  },
  {
    img: '/assets/blogs/post3.svg',
    title: 'Lorem ipsum dolor sit amet consectetur.',
    date: 'May 02, 2024',
    readTime: '3 min read',
  },
];

const categories = [
  { name: 'All', count: 7 },
  { name: 'Technology', count: 4 },
  { name: 'Business', count: 1 },
  { name: 'Marketing', count: 2 },
];

const SideBlogs = () => {
  return (
    <div className="w-full">
      
      {/* Search Bar */}
      <div className="bg-white p-6 rounded-2xl">
        <div className="flex justify-between gap-2 px-4 py-3.5 bg-[#F1F1E5] rounded-2xl">
          <input
            type="text"
            placeholder="Search for any blog articles.."
            className="border-none w-full bg-transparent outline-none"
          />
          <Search />
        </div>
      </div>

      {/* Recent Posts */}
      <div className="bg-white p-6 rounded-2xl my-8">
        <h2 className="text-3xl text-[#303030]">Recent Post</h2>
        <div>
          {recentPosts.map((post, index) => (
            <div key={index} className="flex gap-4 py-5">
              <div>
                <Image
                  src={post.img}
                  alt="post"
                  width={120}
                  height={120}
                  className="rounded-xl"
                />
              </div>
              <div>
                <p className="text-lg font-semibold">{post.title}</p>
                <p className="text-[#666A82]">
                  {post.date} . {post.readTime}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white p-6 rounded-2xl my-8">
        <h2 className="text-3xl text-[#303030]">Categories</h2>
        <div className="uppercase text-xl text-[#303030] mt-4">
          {categories.map((category, index) => (
            <div
              key={index}
              className={`flex justify-between py-5 ${
                index !== categories.length - 1 ? 'border-b border-dashed' : ''
              }`}
            >
              <p>{category.name}</p>
              <p>({category.count})</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default SideBlogs;
