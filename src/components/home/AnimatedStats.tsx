'use client'

import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'

const stats = [
  {
    number: 5,
    suffix: '+',
    label: 'Ages We Serve',
    icon: '🧒',
  },
  {
    number: 1,
    suffix: '',
    label: 'Tulsa Location',
    icon: '📍',
  },
  {
    number: 16,
    suffix: '+',
    label: 'Communities Served',
    icon: '🤝',
  },
  {
    number: 5,
    suffix: '',
    label: 'Days a Week',
    icon: '📅',
  }
]

export default function AnimatedStats() {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  })

  return (
    <section className="bg-navy-900 py-24">
      <div className="container mx-auto px-4" ref={ref}>
        <div className="mb-14 text-center">
          <h2 className="mb-4 font-serif text-3xl text-white md:text-4xl">Making a Real Difference</h2>
          <p className="text-lg text-white/80">
            Serving the Tulsa metro from our midtown office and statewide by telehealth
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/15 bg-white/5 p-6 text-center transition-transform duration-[600ms] hover:scale-105">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-600/20">
                <span className="text-2xl">{stat.icon}</span>
              </div>
              <div className="mb-2 font-serif text-4xl text-white md:text-5xl">
                {inView && (
                  <CountUp start={0} end={stat.number} duration={2.5} separator="," suffix={stat.suffix} />
                )}
              </div>
              <p className="font-medium text-white/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
