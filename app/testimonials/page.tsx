import TestimonialCard from '@/components/TestimonialCard'
import LeadForm from '@/components/LeadForm'
import { getTestimonials } from '@/lib/cosmic'

export const metadata = {
  title: 'Customer Reviews | AutoPilot Cars UK',
  description: 'Read what our happy customers across the UK have to say.',
}

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900">Customer Reviews</h1>
        <p className="text-gray-500 mt-2">
          Trusted by happy buyers across the United Kingdom
        </p>
      </div>

      {testimonials.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 py-16">
          Reviews are coming soon.
        </p>
      )}

      <div className="mt-16" id="enquire">
        <LeadForm />
      </div>
    </div>
  )
}