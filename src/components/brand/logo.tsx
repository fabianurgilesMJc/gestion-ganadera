
type LogoProps = {
  size?: number
  showText?: boolean
  className?: string
}

export function Logo({
  size = 48,
  showText = true,
  className = '',
}: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0 text-brand"
        aria-hidden="true"
      >
        <path d="M32 30 Q16 29 13 12 Q10 37 29 42" />
        <path d="M68 30 Q84 29 87 12 Q90 37 71 42" />

        <path d="M30 34 Q17 26 8 42 Q17 54 29 48" />
        <path d="M70 34 Q83 26 92 42 Q83 54 71 48" />

        <path d="M31 30 Q50 21 69 30 L74 54
          Q74 66 66 73 L34 73 Q26 66 26 54 Z" />

        <rect x="31" y="61" width="38" height="22" rx="10" />

        <path d="M41 71 L43 71 M57 71 L59 71" />
        <path d="M36 47 L38 47 M62 47 L64 47" />
      </svg>

      {showText && (
        <span className="text-xl font-bold text-brand">
          Gestión Ganadera
        </span>
      )}
    </div>
  )
}
