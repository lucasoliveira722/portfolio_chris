interface SectionTitleProps {
  title: string
}

export default function SectionTitle({ title }: SectionTitleProps) {
  return (
    <p className="text-xs tracking-widest uppercase text-[#a78bfa]">
      {title}
    </p>
  )
}
