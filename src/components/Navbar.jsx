'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { lexend, luckiestGuy } from '@/lib/fonts'
import Image from 'next/image'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Service', href: '/our-services' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Projects', href: '/our-projects' },
  { label: 'Blog', href: '/blogs' },
  { label: 'Contact Us', href: '/contact-us' },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const menuRef = useRef(null)
  const pathname = usePathname()

  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    } else {
      document.removeEventListener('mousedown', handleClickOutside)
    }

    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [menuOpen])

  // Handle swipe to close on mobile
  useEffect(() => {
    const handleTouchStart = (e) => {
      touchStartX.current = e.touches[0].clientX
    }

    const handleTouchMove = (e) => {
      touchEndX.current = e.touches[0].clientX
    }

    const handleTouchEnd = () => {
      if (touchStartX.current - touchEndX.current > 50) {
        setMenuOpen(false)
      }
    }

    if (menuOpen) {
      document.addEventListener('touchstart', handleTouchStart)
      document.addEventListener('touchmove', handleTouchMove)
      document.addEventListener('touchend', handleTouchEnd)
    }

    return () => {
      document.removeEventListener('touchstart', handleTouchStart)
      document.removeEventListener('touchmove', handleTouchMove)
      document.removeEventListener('touchend', handleTouchEnd)
    }
  }, [menuOpen])

  const linkClasses = (href) => {
    const pathname = usePathname();
    const isActive = pathname === href;
  
    return `relative px-1 py-0.5 transition-all duration-300 ${
      isActive
        ? 'border-b-2 text-border'
        : 'text-black'
    }`;
  };

  return (
    <div className='w-full'>
      <div className={`w-11/12 z-[999] border border-gray-50 px-3 md:px-6 flex items-center justify-between mx-auto py-3 bg-transparent rounded-xl backdrop-blur shadow ${isScrolled ? 'sticky top-0 shadow-md' : ''}`}>
        
        <div className='text-3xl font-bold cursor-pointer'>
          <Link href='/'>
            <Image src='/logo.png' alt='Design Bazaar' width={280} height={100} />
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className={`hidden md:flex text-lg items-center gap-7 ${lexend.className}`}>
          {navLinks.map(({ label, href }) => (
            <Link key={href} href={href} className={linkClasses(href)}>
              {label}
            </Link>
          ))}
        </div>

        {/* Hamburger Icon */}
        <div className='md:hidden'>
          {menuOpen ? (
            <X className='w-8 h-8 cursor-pointer' onClick={() => setMenuOpen(false)} />
          ) : (
            <Menu className='w-8 h-8 cursor-pointer' onClick={() => setMenuOpen(true)} />
          )}
        </div>
      </div>

      {/* Mobile Sliding Menu */}
      <div
        ref={(node) => {
          menuRef.current = node
        }}
        className={`fixed top-0 right-0 py-10 h-full w-42 bg-white z-[999] shadow-lg transform transition-transform duration-300 ease-in-out ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className={`flex flex-col items-start px-6 gap-6 ${lexend.className} text-lg`}>
          <X className='w-8 h-8 cursor-pointer' onClick={() => setMenuOpen(false)} />
          {navLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className={linkClasses(href)}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Navbar
