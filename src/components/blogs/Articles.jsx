"use client"

import Image from 'next/image'
import ArticleLayout from './ArticleLayout'
import { Search } from 'lucide-react'
import Pagination from '../Pagination'
import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Dummy blog data (you can fetch this from an API or DB)
const allArticles = [
  {
    id: '1',
    heading: 'Eco-Friendly Design Topics',
    img1: '/assets/article1.svg',
    img2: '/assets/blogs/blog1.svg',
    date: '2023-11-01',
  },
  {
    id: '2',
    heading: 'Eco-Friendly Design Topics',
    img1: '/assets/blogs/blog2.svg',
    img2: '/assets/blogs/blog3.svg',
    date: '2023-11-03',
  },
  {
    id: '3',
    heading: 'Eco-Friendly Design Topics',
    img1: '/assets/blogs/blog4.svg',
    img2: '/assets/blogs/blog5.svg',
    date: '2022-10-15',
  },
]

const Articles = () => {
  const [filter, setFilter] = useState('date') // 'date', 'latest', 'old'
  const [searchTerm, setSearchTerm] = useState('')

  // Filter & sort articles
  const filteredArticles = useMemo(() => {
    let result = [...allArticles]

    // Search filter
    if (searchTerm) {
      result = result.filter(article =>
        article.heading.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Sorting filter
    if (filter === 'latest') {
      result.sort((a, b) => new Date(b.date) - new Date(a.date))
    } else if (filter === 'old') {
      result.sort((a, b) => new Date(a.date) - new Date(b.date))
    }

    return result
  }, [filter, searchTerm])

  return (
    <div className='w-full py-10 md:py-20 mt-20'>
      <div className='md:w-11/12 px-5 flex flex-col md:flex-row gap-4 justify-between mx-auto'>
        {/* Search bar */}
        <div className='flex gap-2 px-4 py-3.5 bg-[#F1F1E5] rounded-full md:w-1/3'>
          <Search />
          <input
            type='text'
            placeholder='Search for any blog articles..'
            className='border-none w-full bg-transparent outline-none'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filter buttons */}
        <div className="flex gap-3 ">
          <button
            onClick={() => setFilter('date')}
            className={`px-3.5 cursor-pointer py-2 md:px-5 md:py-3.5 rounded-full transition-all duration-200 ${filter === 'date' ? 'bg-[#96DD7C]' : 'bg-[#f1f1f1]'}`}
          >
            Date via
          </button>
          <button
            onClick={() => setFilter('latest')}
            className={`px-3.5 cursor-pointer py-2 md:px-5 md:py-3.5 rounded-full transition-all duration-200 ${filter === 'latest' ? 'bg-[#96DD7C]' : 'bg-[#f1f1f1]'}`}
          >
            Latest Blog
          </button>
          <button
            onClick={() => setFilter('old')}
            className={`px-3.5 cursor-pointer py-2 md:px-5 md:py-3.5 rounded-full transition-all duration-200 ${filter === 'old' ? 'bg-[#96DD7C]' : 'bg-[#f1f1f1]'}`}
          >
            Old Blog
          </button>
        </div>
      </div>

      {/* Animated blog layout */}
      <div className="mt-10">
        <AnimatePresence>
          {filteredArticles.map(article => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5 }}
            >
              <ArticleLayout
                id={article.id}
                heading={article.heading}
                img1={article.img1}
                img2={article.img2}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Pagination (static for now) */}
      <Pagination totalPages={10} />
    </div>
  )
}

export default Articles
