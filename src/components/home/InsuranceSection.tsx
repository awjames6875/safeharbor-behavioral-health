import Link from 'next/link'

export default function InsuranceSection() {
  const accepting = [
    { name: 'Medicaid/SoonerCare', status: 'active' as const },
    { name: 'Blue Cross Blue Shield', status: 'active' as const },
    { name: 'Aetna', status: 'active' as const },
    { name: 'United Healthcare', status: 'active' as const },
  ]

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-navy-900 mb-4">
            Insurance &amp; Coverage
          </h2>
          <p className="text-lg text-slate-600 mb-10">
            Quality emotional wellness support should be accessible to every family.
          </p>

          <div className="bg-cream-50 rounded-2xl border border-navy-900/10 p-8 mb-6">
            {/* Currently Accepting */}
            <h3 className="text-lg font-bold text-navy-800 mb-4 uppercase tracking-wide">
              Currently Accepting
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {accepting.map((insurance, index) => (
                <div
                  key={index}
                  className="bg-white border border-teal-600/30 rounded-full py-3 px-6 text-base font-semibold text-navy-900 flex items-center gap-2"
                >
                  <span className="text-teal-600">✓</span>
                  {insurance.name}
                </div>
              ))}
            </div>

          </div>

          {/* Disclaimer */}
          <p className="text-sm text-gray-500 italic mb-8">
            Insurance acceptance is subject to individual credentialing and plan participation. 
            Please call to verify your specific plan:{' '}
            <a href="tel:918-553-5746" className="text-teal-600 font-semibold hover:underline">
              (918) 553-5746
            </a>
          </p>

          <div className="soft-card">
            <h3 className="font-serif text-xl text-navy-900 mb-3">
              No Insurance? We Can Help
            </h3>
            <p className="text-gray-600 mb-4">
              We offer sliding scale fees, payment plans, and can help you apply for Medicaid/SoonerCare.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="btn-primary"
              >
                Learn About Financial Assistance
              </Link>
              <a
                href="tel:918-553-5746"
                className="btn-secondary"
              >
                Call for Insurance Verification
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
