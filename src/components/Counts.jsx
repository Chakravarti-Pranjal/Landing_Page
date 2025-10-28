'use client'

import React, { useEffect, useState } from 'react'

const CountBox = ({ id, value, label }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const end = parseInt(value.replace(/\D/g, '')) // Get only number part
    if (start === end) return

    let incrementTime = 20 // ms
    let increment = Math.ceil(end / (1000 / incrementTime)) // Adjust speed (1 sec)

    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        start = end
        clearInterval(timer)
      }
      setCount(start)
    }, incrementTime)

    return () => clearInterval(timer)
  }, [value])

  // Detect if value contains 'k'
  const hasK = value.includes('k')
  const hasPlus = value.includes('+')

  return (
    <div className={`text-center py-10 ${id === 1 && "border-b border-r" } ${id === 2 && "border-b"} ${id === 3 && "border-r"} border-[#ddd] md:border-none`}>
      <h2 className='text-3xl md:text-6xl font-semibold text-[#10171E] tracking-wider'>
        {count}
        {hasK && 'k'}
        {hasPlus && '+'}
      </h2>
      <p className='text-sm md:text-lg mt-3 text-[#666666] leading-5.5'>
        {label.split('<br>').map((line, idx) => (
          <React.Fragment key={idx}>
            {line}
            <br className='hidden md:block' />
          </React.Fragment>
        ))}
      </p>
    </div>
  )
}

const Counts = () => {
  const stats = [
    { value: '20k+', label: 'Project<br> Completed' },
    { value: '12k+', label: 'Happy<br> Customers' },
    { value: '25+', label: 'Years<br> Experience' },
    { value: '33+', label: 'Team<br> Members' },
  ]

  return (
    <div className='w-full bg-[#f8f8f0] py-12 md:py-16'>
      <div className="w-11/12 md:w-10/12 mx-auto bg-[#F0F5DA] rounded-2xl p-5 overflow-hidden grid grid-cols-2 gap-0 md:gap-6 md:grid-cols-4">
        {stats.map((stat, idx) => (
          <CountBox 
            key={idx} 
            id={idx + 1}
            value={stat.value} 
            label={stat.label} 
            index={idx}
          />
        ))}
      </div>
    </div>
  )
}

export default Counts
