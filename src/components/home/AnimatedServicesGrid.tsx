'use client'

import React from 'react'
import { GlowingEffect } from '@/components/ui/glowing-effect'
import Link from 'next/link'

const services = [
  {
    title: "Child Therapy",
    description: "Specialized support for children ages 5-12 navigating anxiety, behavioral challenges, and emotional growth.",
    icon: "🧸",
    link: "/services/child-therapy"
  },
  {
    title: "Teen Counseling",
    description: "A safe space for adolescents to explore their identity, build resilience, and manage academic or social pressures.",
    icon: "🎧",
    link: "/services/teen-counseling"
  },
  {
    title: "Family Support",
    description: "Strengthening family bonds through collaborative sessions that improve communication and understanding.",
    icon: "👨‍👩‍👧‍👦",
    link: "/services/family-therapy"
  },
  {
    title: "Body & Brain",
    description: "Our innovative movement-based program connecting physical wellness with emotional regulation.",
    icon: "🧘",
    link: "/programs/body-brain"
  },
  {
    title: "ADHD & Focus",
    description: "Practical strategies and behavioral interventions to help children thrive at school and home.",
    icon: "🎯",
    link: "/services/adhd-treatment"
  },
  {
    title: "Trauma Recovery",
    description: "Compassionate, trauma-informed care helping children process difficult experiences and find healing.",
    icon: "❤️",
    link: "/services/trauma-treatment"
  }
]

export default function AnimatedServicesGrid() {
  return (
    <section className="bg-cream-50 py-24">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-navy-900 mb-6">
            Comprehensive Care for Every Step
          </h2>
          <p className="text-lg text-slate-600">
            We offer a full spectrum of behavioral health services designed to meet young people where they are and help them grow.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.title} className="list-none">
              <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-slate-200 p-2">
                <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={3} />
              <Link href={service.link} className="soft-card group relative flex h-full flex-col gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-600/10 text-3xl transition-transform duration-[600ms] group-hover:scale-110">
                  {service.icon}
                </div>
                <div>
                  <h3 className="mb-3 font-serif text-xl text-navy-900 transition-colors duration-[600ms] group-hover:text-teal-600">
                    {service.title}
                  </h3>
                  <p className="mb-4 leading-relaxed text-slate-600">{service.description}</p>
                  <div className="flex items-center text-sm font-medium text-teal-600">
                    Learn More
                    <svg className="ml-1 h-4 w-4 transition-transform duration-[600ms] group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-16 text-center">
          <Link href="/services" className="btn-secondary">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  )
}
