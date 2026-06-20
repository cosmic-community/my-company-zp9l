import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative bg-brand-900 text-white overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://imgix.cosmicjs.com/c507cac0-6ca2-11f1-a7b1-a329933c1eaf-autopilot-photo-1503376780353-7e6692767b70-1781958177121.jpeg?w=2000&h=1000&fit=crop&auto=format,compress"
          alt="Quality used cars"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900 via-brand-900/80 to-brand-900/40" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-2xl">
          <span className="inline-block bg-accent-500 text-white text-sm font-bold px-4 py-1.5 rounded-full mb-5">
            Every Car Under £10,000
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5">
            Quality Used Cars in London — Delivered Across the UK
          </h1>
          <p className="text-lg md:text-xl text-brand-100 mb-8">
            Browse our hand-picked range of affordable, reliable cars. Honest prices,
            no hidden fees, and nationwide delivery to your door.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/cars"
              className="bg-accent-500 hover:bg-accent-600 text-white font-bold px-7 py-3.5 rounded-lg transition-colors"
            >
              Browse Cars
            </Link>
            <Link
              href="/#enquire"
              className="bg-white/10 hover:bg-white/20 backdrop-blur text-white font-bold px-7 py-3.5 rounded-lg transition-colors border border-white/30"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}