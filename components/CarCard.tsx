import Link from 'next/link'
import type { Car } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface CarCardProps {
  car: Car
}

export default function CarCard({ car }: CarCardProps) {
  if (!car) return null

  const image = car.metadata?.featured_image
  const price = car.metadata?.price
  const make = getMetafieldValue(car.metadata?.make)
  const model = getMetafieldValue(car.metadata?.model)
  const year = car.metadata?.year
  const mileage = car.metadata?.mileage
  const fuel = getMetafieldValue(car.metadata?.fuel_type)
  const transmission = getMetafieldValue(car.metadata?.transmission)
  const isFeatured = car.metadata?.featured_deal === true

  return (
    <Link
      href={`/cars/${car.slug}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 flex flex-col"
    >
      <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden">
        {image ? (
          <img
            src={`${image.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
            alt={car.title}
            width={400}
            height={250}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl">🚗</div>
        )}
        {isFeatured && (
          <span className="absolute top-3 left-3 bg-accent-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            ⭐ Featured Deal
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-lg text-gray-900">
          {make} {model}
        </h3>
        <p className="text-sm text-gray-500 mb-3">{car.title}</p>
        <div className="flex flex-wrap gap-2 text-xs text-gray-600 mb-4">
          {year ? <span className="bg-gray-100 px-2 py-1 rounded">{year}</span> : null}
          {mileage != null ? (
            <span className="bg-gray-100 px-2 py-1 rounded">
              {mileage.toLocaleString()} mi
            </span>
          ) : null}
          {fuel ? <span className="bg-gray-100 px-2 py-1 rounded">{fuel}</span> : null}
          {transmission ? (
            <span className="bg-gray-100 px-2 py-1 rounded">{transmission}</span>
          ) : null}
        </div>
        <div className="mt-auto flex items-center justify-between">
          {price != null ? (
            <span className="text-2xl font-extrabold text-brand-700">
              £{price.toLocaleString()}
            </span>
          ) : (
            <span className="text-sm text-gray-500">Price on request</span>
          )}
          <span className="text-sm font-medium text-brand-600 group-hover:underline">
            View →
          </span>
        </div>
      </div>
    </Link>
  )
}