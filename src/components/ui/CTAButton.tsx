interface CTAButtonProps {
  label: string
  href: string
  target?: string
}

export default function CTAButton({ label, href, target }: CTAButtonProps) {
  return (
    <a
      href={href}
      target={target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      className="inline-block bg-[#a78bfa] text-[#0f0f0f] text-xs font-bold uppercase tracking-widest px-6 py-3"
    >
      {label}
    </a>
  )
}
