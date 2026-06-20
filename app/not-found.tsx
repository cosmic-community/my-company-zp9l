import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <p className="text-6xl mb-4">🚗</p>
      <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Page Not Found</h1>
      <p className="text-gray-600 mb-8">
        Sorry, we couldn't find what you were looking for.
      </p>
      <Link
        href="/"
        className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-bold px-7 py-3.5 rounded-lg transition-colors"
      >
        Back to Home
      </Link>
    </div>
  )
}