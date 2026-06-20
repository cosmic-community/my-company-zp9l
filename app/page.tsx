import Link from 'next/link'
import Hero from '@/components/Hero'
import CarCard from '@/components/CarCard'
import TestimonialCard from '@/components/TestimonialCard'
import LeadForm from '@/components/LeadForm'
import { getCars, getFeaturedCars, getTestimonials } from '@/lib/cosmic'

export default async function HomePage() {
  const [featuredCars, allCars, testimonials] = await Promise.all([
    getFeaturedCars(),
    getCars(),
    getTestimonials(),
  ])

  const carsToShow = featuredCars.length > 0 ? featuredCars : allCars.slice(0, 6)
  const reviewsToShow = testimonials.slice(0, 3)

  return (
    <>
      <Hero />

      {/* Trust strip */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-2xl font-extrabold text-brand-700">Under £10k</p>
            <p className="text-sm text-gray-500">Affordable Pricing</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-brand-700">UK-Wide</p>
            <p className="text-sm text-gray-500">Nationwide Delivery</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-brand-700">London</p>
            <p className="text-sm text-gray-500">Based & Trusted</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-brand-700">No Fees</p>
            <p className="text-sm text-gray-500">Honest Deals</p>
          </div>
        </div>
      </section>

      {/* Featured cars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">
              {featuredCars.length > 0 ? 'Featured Deals' : 'Our Cars'}
            </h2>
            <p className="text-gray-500 mt-1">Hand-picked vehicles ready to drive away</p>
          </div>
          <Link href="/cars" className="text-brand-600 font-semibold hover:underline">
            View all →
          </Link>
        </div>
        {carsToShow.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {carsToShow.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No cars available right now. Please check back soon.</p>
        )}
      </section>

      {/* Testimonials */}
      {reviewsToShow.length > 0 && (
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-extrabold text-gray-900">What Our Customers Say</h2>
              <p className="text-gray-500 mt-1">Trusted by buyers across the UK</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviewsToShow.map((t) => (
                <TestimonialCard key={t.id} testimonial={t} />
              ))}
            </div>
            <div className="text-center mt-8">
              <Link href="/testimonials" className="text-brand-600 font-semibold hover:underline">
                Read more reviews →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Lead capture */}
      <section id="enquire" className="bg-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                Ready to Find Your Next Car?
              </h2>
              <p className="text-gray-600 mb-6">
                Whether you're in London or anywhere in the UK, our friendly team is here to
                help you get behind the wheel of an affordable, reliable car. Fill in the form
                and we'll be in touch.
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center gap-3">✅ Every car under £10,000</li>
                <li className="flex items-center gap-3">✅ Nationwide UK delivery</li>
                <li className="flex items-center gap-3">✅ Honest, no-pressure service</li>
              </ul>
            </div>
            <LeadForm />
          </div>
        </div>
      </section>
    </>
  )
}