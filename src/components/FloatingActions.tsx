'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function FloatingActions() {
  const [isOpen, setIsOpen] = useState(false)
  const [showChat, setShowChat] = useState(false)
  const [isStoryOnScreen, setIsStoryOnScreen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    // Show chat bubble after 5 seconds
    const timer = setTimeout(() => setShowChat(true), 5000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // Hide the chat bubble while the homepage story hero is on screen so it doesn't cover the story text or call button
    setIsStoryOnScreen(false)
    const story = document.querySelector('section[aria-label="Safe Harbor story"]')
    if (!story) return
    const observer = new IntersectionObserver(([entry]) => setIsStoryOnScreen(entry.isIntersecting))
    observer.observe(story)
    return () => observer.disconnect()
  }, [pathname])

  const actions = [
    {
      icon: '📞',
      label: 'Call Now',
      href: 'tel:918-553-5746',
      color: 'from-teal-500 to-teal-600'
    },
    {
      icon: '📅',
      label: 'Schedule',
      href: '/contact',
      color: 'from-navy-700 to-navy-900'
    },
    {
      icon: '🆘',
      label: 'Crisis Help',
      href: '/resources/crisis-help',
      color: 'from-navy-800 to-navy-900'
    }
  ]

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50 hidden lg:block">
        {/* Action Items */}
        {isOpen && (
          <div className="absolute bottom-20 right-0 space-y-3">
            {actions.map((action, index) => (
              <a
                key={index}
                href={action.href}
                className="flex items-center justify-end group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="mr-3 px-3 py-1 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {action.label}
                </span>
                <div className={`w-14 h-14 bg-gradient-to-br ${action.color} rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110 active:scale-95`}>
                  <span className="text-2xl">{action.icon}</span>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Main FAB */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-16 h-16 bg-gradient-to-br from-teal-500 to-navy-700 rounded-full shadow-2xl flex items-center justify-center text-white relative overflow-hidden group hover:scale-110 active:scale-95 transition-transform ${isOpen ? 'rotate-45' : ''}`}
        >
          {/* Pulse Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500 to-navy-700 rounded-full animate-ping" />
          
          {/* Icon */}
          <svg className="w-8 h-8 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {/* Chat Bubble */}
      {showChat && !isOpen && !isStoryOnScreen && (
        <div className="fixed bottom-28 right-6 z-40 hidden lg:block">
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-4 max-w-xs">
              <button
                onClick={() => setShowChat(false)}
                className="absolute -top-2 -right-2 w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs hover:bg-gray-300"
              >
                ✕
              </button>
              <p className="text-sm font-semibold text-gray-800 mb-1">
                Need help? We're here! 💚
              </p>
              <p className="text-xs text-gray-600">
                Call or schedule a visit
              </p>
            </div>
            <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white transform rotate-45" />
          </div>
        </div>
      )}
    </>
  )
}