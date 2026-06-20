import type { TeamMember } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface TeamCardProps {
  member: TeamMember
}

export default function TeamCard({ member }: TeamCardProps) {
  if (!member) return null

  const name = getMetafieldValue(member.metadata?.name) || member.title
  const role = getMetafieldValue(member.metadata?.role)
  const bio = getMetafieldValue(member.metadata?.bio)
  const email = getMetafieldValue(member.metadata?.email)
  const phone = getMetafieldValue(member.metadata?.phone)
  const photo = member.metadata?.photo

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden text-center p-6">
      <div className="w-28 h-28 mx-auto rounded-full overflow-hidden bg-gray-100 mb-4">
        {photo ? (
          <img
            src={`${photo.imgix_url}?w=224&h=224&fit=crop&auto=format,compress`}
            alt={name}
            width={112}
            height={112}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-3xl">👤</div>
        )}
      </div>
      <h3 className="font-bold text-lg text-gray-900">{name}</h3>
      {role ? <p className="text-brand-600 text-sm font-medium mb-3">{role}</p> : null}
      {bio ? <p className="text-sm text-gray-600 mb-4">{bio}</p> : null}
      <div className="space-y-1 text-sm">
        {email ? (
          <a href={`mailto:${email}`} className="block text-brand-600 hover:underline">
            {email}
          </a>
        ) : null}
        {phone ? (
          <a href={`tel:${phone}`} className="block text-gray-700 hover:underline">
            {phone}
          </a>
        ) : null}
      </div>
    </div>
  )
}