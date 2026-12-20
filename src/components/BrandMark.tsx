export function BrandMark({
  className = 'w-7 h-7',
  inverted = false,
}: {
  className?: string
  inverted?: boolean
}) {
  const fill = inverted ? '#ffffff' : '#0a0a0a'
  const cut = inverted ? '#0a0a0a' : '#ffffff'
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <circle cx="18" cy="18" r="17" fill={fill} />
      <path d="M5 12.2H31" stroke={cut} strokeWidth="2.1" />
      <path d="M2.5 18H33.5" stroke={cut} strokeWidth="2.1" />
      <path d="M5 23.8H31" stroke={cut} strokeWidth="2.1" />
      <path d="M14.5 4.5L21.5 31.5" stroke={cut} strokeWidth="1.9" />
    </svg>
  )
}
