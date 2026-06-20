import TeamCard from '@/components/TeamCard'
import { getTeamMembers } from '@/lib/cosmic'

export const metadata = {
  title: 'Our Team | AutoPilot Cars UK',
  description: 'Meet the friendly team behind AutoPilot Cars UK.',
}

export default async function TeamPage() {
  const members = await getTeamMembers()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900">Meet The Team</h1>
        <p className="text-gray-500 mt-2">
          The friendly faces helping you find your perfect car
        </p>
      </div>

      {members.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {members.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 py-16">
          Team information is coming soon.
        </p>
      )}
    </div>
  )
}