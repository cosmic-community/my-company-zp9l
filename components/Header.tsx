import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🚗</span>
            <span className="font-extrabold text-lg text-brand-700">
              AutoPilot Cars UK
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
            <Link href="/" className="hover:text-brand-600 transition-colors">
              Home
            </Link>
            <Link href="/cars" className="hover:text-brand-600 transition-colors">
              Cars
            </Link>
            <Link href="/team" className="hover:text-brand-600 transition-colors">
              Our Team
            </Link>
            <Link href="/testimonials" className="hover:text-brand-600 transition-colors">
              Reviews
            </Link>
            <Link
              href="/#enquire"
              className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Enquire Now
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}