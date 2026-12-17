export default function TrustBar() {
  const trustItems = [
    { icon: '✓', text: 'Medicaid Accepted' },
    { icon: '📅', text: 'Same Week Appointments' },
    { icon: '🆘', text: 'Crisis Line: Call 988' },
    { icon: '🛡️', text: 'HIPAA Compliant' },
  ]

  return (
    <section className="bg-navy-900 py-6 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-4 text-center md:grid-cols-4">
          {trustItems.map((item, index) => (
            <div key={index} className="flex items-center justify-center space-x-2">
              <span className="text-xl text-teal-500">{item.icon}</span>
              <span className="text-sm font-medium md:text-base">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
