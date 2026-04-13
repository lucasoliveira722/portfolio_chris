import SectionTitle from '@/components/ui/SectionTitle'
import TimelineItem, { type Experience } from './TimelineItem'

const EXPERIENCES: Experience[] = [
  {
    role: 'Senior SEO Strategist',
    company: 'Agency XYZ',
    period: '2022–present',
    description: [
      'Led organic growth strategy for 12 clients, achieving an average +200% traffic increase.',
      'Coordinated cross-functional teams to align content, technical SEO, and link-building initiatives.',
    ],
  },
  {
    role: 'Content Marketing Lead',
    company: 'Startup ABC',
    period: '2020–2022',
    description: [
      'Built and managed content strategy from scratch, growing the blog to 50k monthly readers.',
      'Hired and managed a team of 4 freelance writers and an in-house editor.',
    ],
  },
  {
    role: 'SEO Analyst',
    company: 'Digital Agency DEF',
    period: '2018–2020',
    description: [
      'Conducted keyword research, on-page optimization, and link building for e-commerce clients.',
      'Delivered monthly performance reports and recommendations to client stakeholders.',
    ],
  },
]

export default function ExperiencesSection() {
  return (
    <section className="bg-[#0f0f0f] px-8 py-16">
      <SectionTitle title="Experience" />
      <div className="mt-6">
        {EXPERIENCES.map((exp, index) => (
          <TimelineItem
            key={index}
            experience={exp}
            isLast={index === EXPERIENCES.length - 1}
          />
        ))}
      </div>
    </section>
  )
}
