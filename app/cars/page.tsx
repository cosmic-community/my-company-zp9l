import CarCard from '@/components/CarCard'
import LeadForm from '@/components/LeadForm'
import { getCars } from '@/lib/cosmic'

export const metadata = {
  title: 'Browse Cars | AutoPilot Cars UK',
  description: 'Browse our full range of quality used cars under £10,000.',
}

export default async function CarsPage() {
  const cars = await getCars()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900">Our Cars</h1>
        <p className="text-gray-500 mt-2">
          Quality vehicles under £10,000 — delivered across the UK
        </p>
      </div>

      {cars.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 py-16">
          No cars are available right now. Please check back soon.
        </p>
      )}

      <div className="mt-16" id="enquire">
        <LeadForm />
      </div>
    </div>
  )
}