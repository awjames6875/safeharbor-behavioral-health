import { Metadata } from 'next'
import { GlowingEffect } from '@/components/ui/glowing-effect'
import ScrollHarborHero from '@/components/home/ScrollHarborHero'
import TrustBar from '@/components/home/TrustBar'
import AnimatedServicesGrid from '@/components/home/AnimatedServicesGrid'
import AnimatedStats from '@/components/home/AnimatedStats'
import BodyBrainFeature from '@/components/home/BodyBrainFeature'
import BlogFeature from '@/components/home/BlogFeature'
import InsuranceSection from '@/components/home/InsuranceSection'
import ContactSection from '@/components/home/ContactSection'

export const metadata: Metadata = {
  title: 'Behavioral Health Tulsa | Ages 5+ | Same-Week Appointments | Safe Harbor',
  description: 'Safe Harbor Behavioral Health serves children, teens, and adults in Tulsa, OK. Medicaid, Blue Cross Blue Shield, and Aetna accepted. Same-week appointments. Telehealth available statewide. Call (918) 553-5746.',
  keywords: 'behavioral health Tulsa, mental health Tulsa Oklahoma, Medicaid mental health Tulsa, adult therapy Tulsa, child therapy Tulsa, teen therapy Tulsa, telehealth Oklahoma Medicaid, same week mental health Tulsa, BCBS therapy Tulsa, Aetna therapy Tulsa, Safe Harbor Behavioral Health, Adam James Tulsa, reentry mental health Oklahoma',
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title: 'Behavioral Health Tulsa | Ages 5+ | Same-Week Appointments | Safe Harbor',
    description: 'Safe Harbor Behavioral Health serves children, teens, and adults in Tulsa, OK. Medicaid, BCBS, and Aetna accepted. Same-week appointments. Telehealth statewide.',
    url: 'https://www.safeharborbehavioralhealth.com',
    images: [
      {
        url: '/images/home-og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Safe Harbor Behavioral Health - Tulsa Oklahoma - Ages 5 and Up Welcome',
      }
    ]
  },
  twitter: {
    title: 'Behavioral Health Tulsa | Ages 5+ | Same-Week Appointments | Safe Harbor',
    description: 'Safe Harbor Behavioral Health serves children, teens, and adults in Tulsa, OK. Medicaid, BCBS, and Aetna accepted. Same-week appointments.',
    images: ['/images/home-twitter-image.jpg']
  }
}

export default function HomePage() {
  const homePageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "name": "Safe Harbor Behavioral Health",
        "url": "https://www.safeharborbehavioralhealth.com",
        "telephone": "+19185535746",
        "founder": {
          "@type": "Person",
          "name": "Adam James"
        },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "2510 East 15th Street",
          "addressLocality": "Tulsa",
          "addressRegion": "OK",
          "postalCode": "74104",
          "addressCountry": "US"
        },
        "description": "Safe Harbor Behavioral Health provides mental health services for children, teens, and adults in Tulsa, Oklahoma. Medicaid, Blue Cross Blue Shield, and Aetna accepted. Same-week appointments available. Telehealth available statewide.",
        "openingHours": ["Mo-Fr 08:00-18:00", "Sa 09:00-14:00"],
        "priceRange": "Medicaid Accepted",
        "areaServed": "Oklahoma"
      },
      {
        "@type": "WebPage",
        "name": "Behavioral Health Tulsa | Ages 5+ | Same-Week Appointments | Safe Harbor",
        "description": "Safe Harbor Behavioral Health serves children, teens, and adults in Tulsa, OK. Medicaid, Blue Cross Blue Shield, and Aetna accepted. Same-week appointments. Telehealth statewide.",
        "url": "https://www.safeharborbehavioralhealth.com",
        "mainEntity": {
          "@type": "MedicalBusiness",
          "name": "Safe Harbor Behavioral Health",
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Behavioral Health Services",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Individual Therapy for Children",
                  "description": "One-on-one therapy sessions for children ages 5-12"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Teen Therapy Services",
                  "description": "Specialized therapy for teenagers and adolescents"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Adult Behavioral Health",
                  "description": "Mental health support for adults including recovery and reentry populations"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Telehealth Therapy Oklahoma",
                  "description": "Secure Zoom therapy sessions available statewide in Oklahoma"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Family Therapy",
                  "description": "Family counseling and therapy sessions"
                }
              }
            ]
          }
        },
        "breadcrumb": {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.safeharborbehavioralhealth.com"
            }
          ]
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homePageSchema)
        }}
      />
      <ScrollHarborHero />

      <section className="bg-cream-50 px-4 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 font-serif text-3xl text-navy-900 md:text-4xl">Care that feels safe, close to home</h2>
          <p className="text-lg leading-relaxed text-slate-600">
            Safe Harbor Behavioral Health offers counseling and recovery support in Tulsa, Oklahoma, for children, teens, and adults. We accept Medicaid/SoonerCare, Blue Cross Blue Shield, Aetna, and United Healthcare, and offer same-week appointments.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="/contact" className="btn-primary">Schedule an Appointment</a>
            <a href="tel:918-553-5746" className="btn-secondary">Call (918) 553-5746</a>
          </div>
        </div>
      </section>

      {/* Three-Path CTA */}
      <section className="bg-white px-4 py-24">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="mb-4 font-serif text-3xl text-navy-900 md:text-4xl">How Can We Help?</h2>
          <p className="mx-auto mb-14 max-w-2xl text-lg text-slate-600">Choose your path. We&apos;ll take it from there. Same-week appointments available.</p>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { href: '/parents', icon: '👨‍👩‍👧', title: "I'm a Parent", text: 'Support for children and teens through our Body & Brain program and licensed counselors.' },
              { href: '/services/adult-mental-health', icon: '🙋', title: 'I Need Help', text: 'Adult emotional wellness support and drug and alcohol counseling. Medicaid, BCBS, and Aetna accepted. Zoom sessions statewide. Same-week appointments.' },
              { href: '/partners', icon: '🏢', title: "I'm an Organization", text: 'Partner with us to bring behavioral health directly to your facility. We fund your program.' },
            ].map((path) => (
              <div key={path.href} className="relative rounded-[1.25rem] border-[0.75px] border-slate-200 p-2">
                <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={3} />
              <a href={path.href} className="soft-card group relative block h-full text-left">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-600/10 text-2xl">{path.icon}</div>
                <h3 className="mb-2 font-serif text-xl text-navy-900 transition-colors duration-[600ms] group-hover:text-teal-600">{path.title}</h3>
                <p className="leading-relaxed text-slate-600">{path.text}</p>
              </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TrustBar />
      <AnimatedServicesGrid />
      <AnimatedStats />
      <BodyBrainFeature />
      <BlogFeature />
      <InsuranceSection />
      <ContactSection />
    </>
  )
}