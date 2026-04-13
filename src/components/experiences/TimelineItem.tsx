export interface Experience {
  role: string
  company: string
  period: string
  description: string
}

interface TimelineItemProps {
  experience: Experience
  isLast: boolean
}

export default function TimelineItem({ experience, isLast }: TimelineItemProps) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className="w-3 h-3 rounded-full bg-[#a78bfa] flex-shrink-0 mt-1" />
        {!isLast && (
          <div className="w-px bg-[#333] flex-1 min-h-8 mt-1" />
        )}
      </div>
      <div className="pb-8">
        <p className="text-white font-bold text-sm">{experience.role}</p>
        <p className="text-[#a78bfa] text-xs">
          {experience.company} · {experience.period}
        </p>
        <p className="text-[#777] text-xs mt-1">{experience.description}</p>
      </div>
    </div>
  )
}
