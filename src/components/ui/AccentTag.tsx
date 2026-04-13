interface AccentTagProps {
  label: string
}

export default function AccentTag({ label }: AccentTagProps) {
  return (
    <span className="border border-[#a78bfa] text-[#a78bfa] text-xs px-3 py-1 rounded-full">
      {label}
    </span>
  )
}
