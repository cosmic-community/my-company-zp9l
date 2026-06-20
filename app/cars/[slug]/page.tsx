// app/cars/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import LeadForm from '@/components/LeadForm'
import { getCar, getMetafieldValue } from '@/lib/cosmic'

export default async function CarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const car = await getCar(slug)

  if (!car) {
    notFound()
  }

  const image = car.metadata?.featured_image
  const gallery = car.metadata?.gallery || []
  const price = car.metadata?.price
  const make = getMetafieldValue(car.metadata?.make)
  const model = getMetafieldValue(car.metadata?.model)
  const year = car.metadata?.year
  const mileage = car.metadata?.mileage
  const fuel = getMetafieldValue(car.metadata?.fuel_type)
  const transmission = getMetafieldValue(car.metadata?.transmission)
  const description = getMetafieldValue(car.metadata?.description)

  const specs = [
    { label: 'Make', value: make },
    { label: 'Model', value: model },
    { label: 'Year', value: year != null ? String(year) : '' },
    { label: 'Mileage', value: mileage != null ? `${mileage.toLocaleString()} miles` : '' },
    { label: 'Fuel', value: fuel },
    { label: 'Transmission', value: transmission },
  ].filter((s) => s.value)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link href="/cars" className="text-brand-600 font-medium hover:underline">
        ← Back to all cars
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-6">
        <div>
          <div className="rounded-2xl overflow-hidden bg-gray-100 aspect-[16/10]">
            {image ? (
              <img
                src={`${image.imgix_url}?w=1200&h=750&fit=crop&auto=format,compress`}
                alt={car.title}
                width={600}
                height={375}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl">🚗</div>
            )}
          </div>
          {gallery.length > 0 && (
            <div className="grid grid-cols-3 gap-3 mt-3">
              {gallery.slice(0, 6).map((img, i) => (
                <img
                  key={i}
                  src={`${img.imgix_url}?w=400&h=300&fit=crop&auto=format,compress`}
                  alt={`${car.title} ${i + 1}`}
                  width={200}
                  height={150}
                  className="w-full h-24 object-cover rounded-lg"
                />
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">
            {make} {model}
          </h1>
          <p className="text-gray-500 mb-4">{car.title}</p>

          {price != null ? (
            <p className="text-4xl font-extrabold text-brand-700 mb-6">
              £{price.toLocaleString()}
            </p>
          ) : (
            <p className="text-xl text-gray-600 mb-6">Price on request</p>
          )}

          <div className="grid grid-cols-2 gap-3 mb-6">
            {specs.map((spec) => (
              <div key={spec.label} className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">{spec.label}</p>
                <p className="font-semibold text-gray-900">{spec.value}</p>
              </div>
            ))}
          </div>

          {description ? (
            <div className="prose prose-sm max-w-none text-gray-700 mb-6">
              <p>{description}</p>
            </div>
          ) : null}

          <Link
            href="#enquire"
            className="inline-block bg-accent-500 hover:bg-accent-600 text-white font-bold px-7 py-3.5 rounded-lg transition-colors"
          >
            Enquire About This Car
          </Link>
        </div>
      </div>

      <div className="mt-16" id="enquire">
        <LeadForm />
      </div>
    </div>
  )
}