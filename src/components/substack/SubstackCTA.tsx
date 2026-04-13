import SectionTitle from '@/components/ui/SectionTitle'
import CTAButton from '@/components/ui/CTAButton'

export default function SubstackCTA() {
  return (
    <section className="bg-[#0f0f0f] border-t border-[#a78bfa] px-8 py-16">
      <SectionTitle title="Writing" />
      <p className="text-[#aaa] text-sm mt-2 mb-6 max-w-md">
        I write about SEO, content strategy, and organic growth.
      </p>
      <CTAButton label="Read on Substack" href="#" target="_blank" />
    </section>
  )
}
