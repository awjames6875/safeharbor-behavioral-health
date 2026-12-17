import Link from 'next/link'

export default function MobileActionBar() {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-[60] bg-white border-t border-slate-200 shadow-[0_-2px_8px_rgba(0,0,0,0.08)] px-4 py-2 flex gap-3">
      <a
        href="tel:918-553-5746"
        className="flex-1 min-h-[44px] flex items-center justify-center rounded-full border-2 border-navy-900 text-navy-900 text-sm font-semibold"
      >
        Call (918) 553-5746
      </a>
      <Link
        href="/contact"
        className="flex-1 min-h-[44px] flex items-center justify-center rounded-full bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700"
      >
        Schedule
      </Link>
    </div>
  )
}
