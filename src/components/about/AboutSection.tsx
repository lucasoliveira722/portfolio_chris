import SectionTitle from '@/components/ui/SectionTitle'
import AccentTag from '@/components/ui/AccentTag'
import CTAButton from '@/components/ui/CTAButton'

const SKILLS = ['SEO', 'Content Strategy', 'Organic Growth', 'Data Analytics']

export default function AboutSection() {
  return (
    <section className="bg-[#0f0f0f] px-8 py-16">
      <div className="flex flex-col md:flex-row gap-10 items-start max-w-4xl mx-auto">
        {/* Left: photo placeholder — replace src with next/image + real photo when available */}
        <div className="flex-shrink-0 border-l-2 border-[#a78bfa] pl-2 w-full md:w-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://cataas.com/cat/black"
            alt="Profile photo"
            className="object-cover w-full md:w-[320px] md:h-[320px] aspect-square"
          />
        </div>
        {/* Right: bio content */}
        <div className="flex flex-col gap-4 flex-1">
          <SectionTitle title="About Me" />
          <p className="text-[#aaa] text-sm leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((skill) => (
              <AccentTag key={skill} label={skill} />
            ))}
          </div>
          <CTAButton label="Get in touch" href="mailto:placeholder@email.com" />
        </div>
      </div>
    </section>
  )
}
