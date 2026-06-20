import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-brand-900 text-brand-100 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🚗</span>
              <span className="font-extrabold text-lg text-white">
                AutoPilot Cars UK
              </span>
            </div>
            <p className="text-sm text-brand-200">
              Quality used cars under £10,000. Based in London, delivering
              nationwide across the UK.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/cars" className="hover:text-white">Browse Cars</Link></li>
              <li><Link href="/team" className="hover:text-white">Our Team</Link></li>
              <li><Link href="/testimonials" className="hover:text-white">Customer Reviews</Link></li>
              <li><Link href="/#enquire" className="hover:text-white">Enquire Now</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-3">Get In Touch</h3>
            <p className="text-sm text-brand-200">London, United Kingdom</p>
            <p className="text-sm text-brand-200">Nationwide UK delivery available</p>
          </div>
        </div>
        <div className="border-t border-brand-800 mt-8 pt-6 text-sm text-brand-300">
          © {year} AutoPilot Cars UK. All rights reserved.
        </div>
      </div>
    </footer>
  )
}