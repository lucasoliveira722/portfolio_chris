interface AccentTagProps {
  label: string
}

export default function AccentTag({ label }: AccentTagProps) {
  return (
    <span className="border border-[#6ee7b7] text-[#6ee7b7] text-xs px-3 py-1 rounded-full">
      {label}
    </span>
  )
}
