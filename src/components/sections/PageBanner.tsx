import type { ReactNode } from 'react'

interface PageBannerProps {
  title: string
  subtitle?: string
  children?: ReactNode
}

export default function PageBanner({ title, subtitle, children }: PageBannerProps) {
  return (
    <section className="page-banner relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-primary-800 pt-44 pb-28 md:pb-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-teal-500/20 blur-3xl"
      />
      <div className="container relative mx-auto px-4">
        <h1 className="page-banner-title mb-4 text-4xl font-bold md:text-5xl">{title}</h1>
        {subtitle && <p className="page-banner-subtitle max-w-2xl text-xl">{subtitle}</p>}
        {children}
      </div>
      <svg
        aria-hidden="true"
        className="absolute bottom-0 left-0 block h-12 w-full text-cream-50 md:h-16"
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0 32C240 64 480 64 720 40C960 16 1200 8 1440 32V64H0Z" />
      </svg>
    </section>
  )
}
