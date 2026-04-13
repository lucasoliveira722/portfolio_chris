interface SectionTitleProps {
  title: string
}

export default function SectionTitle({ title }: SectionTitleProps) {
  return (
    <p className="text-xs tracking-widest uppercase text-[#6ee7b7]">
      {title}
    </p>
  )
}
