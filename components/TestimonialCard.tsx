import type { Testimonial } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface TestimonialCardProps {
  testimonial: Testimonial
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  if (!testimonial) return null

  const name = getMetafieldValue(testimonial.metadata?.customer_name) || testimonial.title
  const location = getMetafieldValue(testimonial.metadata?.location)
  const quote = getMetafieldValue(testimonial.metadata?.quote)
  const carPurchased = getMetafieldValue(testimonial.metadata?.car_purchased)
  const rating = testimonial.metadata?.rating ?? 0
  const photo = testimonial.metadata?.photo

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
      <div className="flex text-accent-500 mb-3">
        {Array.from({ length: 5 }, (_, index) => (
          <svg
            key={index}
            className={`w-5 h-5 ${index < rating ? 'text-accent-500' : 'text-gray-200'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.446a1 1 0 00-.364 1.118l1.287 3.957c.3.92-.755 1.688-1.539 1.118l-3.367-2.446a1 1 0 00-1.176 0l-3.367 2.446c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.27 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
          </svg>
        ))}
      </div>
      {quote ? <p className="text-gray-700 italic mb-4 flex-1">“{quote}”</p> : null}
      <div className="flex items-center gap-3 mt-auto">
        {photo ? (
          <img
            src={`${photo.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
            alt={name}
            width={48}
            height={48}
            className="w-12 h-12 rounded-full object-cover"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">👤</div>
        )}
        <div>
          <p className="font-semibold text-gray-900 text-sm">{name}</p>
          {location ? <p className="text-xs text-gray-500">{location}</p> : null}
          {carPurchased ? (
            <p className="text-xs text-brand-600">Bought: {carPurchased}</p>
          ) : null}
        </div>
      </div>
    </div>
  )
}