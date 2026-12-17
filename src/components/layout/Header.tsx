'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import Navigation from './Navigation'
import { MedicaidBadge } from '@/components/TrustBadges'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 w-full z-[100] transition-all duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${scrolled ? 'bg-white shadow-[0_8px_24px_-12px_rgba(30,58,138,0.25)]' : 'bg-white shadow-sm'}`}>
      {/* Crisis Banner */}
      <div className="bg-navy-900 text-white py-2 px-4 text-center text-sm font-medium tracking-wide">
        <div className="container mx-auto flex justify-center md:justify-between items-center">
          <span className="hidden md:inline opacity-90">Compassionate care for your family</span>
          <div className="flex items-center gap-2">
            <span>In Crisis?</span>
            <a href="tel:988" className="inline-flex min-h-[44px] items-center bg-white text-navy-900 hover:bg-cream-100 px-4 rounded-full transition-colors font-bold shadow-sm">
              Call or Text 988
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center space-x-3 group shrink-0">
            <div className="relative w-12 h-12 md:w-14 md:h-14 overflow-hidden rounded-full border-2 border-teal-100 shadow-md transform group-hover:scale-105 transition-transform duration-300">
              <img src="/logo.webp" alt="Safe Harbor Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-xl font-serif font-bold text-navy-900 tracking-tight whitespace-nowrap">Safe Harbor</div>
              <p className="text-xs text-teal-700 font-medium tracking-wide uppercase whitespace-nowrap">Behavioral Health</p>
            </div>
          </Link>

          <nav className="hidden xl:block">
            <Navigation />
          </nav>

          <div className="flex items-center space-x-4">
            <MedicaidBadge className="hidden xl:flex opacity-90 hover:opacity-100 transition-opacity" />
            <Link
              href="/contact"
              className="hidden lg:inline-block bg-teal-600 text-white px-5 py-2.5 rounded-full hover:bg-teal-700 transition-all shadow-md hover:shadow-lg text-sm font-semibold tracking-wide transform hover:-translate-y-0.5 min-h-[44px] items-center"
            >
              Schedule Appointment
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="xl:hidden p-2.5 min-h-[44px] min-w-[44px] text-slate-600 hover:text-teal-600 transition-colors"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="xl:hidden py-4 border-t border-slate-100 bg-white absolute left-0 right-0 px-4 shadow-lg animate-slide-down">
            <Navigation mobile onItemClick={() => setIsMenuOpen(false)} />
            <Link
              href="/contact"
              className="block w-full text-center bg-teal-600 text-white px-4 py-3 rounded-xl hover:bg-teal-700 transition-colors mt-4 font-medium shadow-md"
              onClick={() => setIsMenuOpen(false)}
            >
              Schedule Appointment
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
