import { useId } from 'react'

/** REVO® wordmark — SVG, display font, wide tracking, silver→white gradient. */
export default function Logo({ className = 'h-5', title = 'REVO®' }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  return (
    <svg viewBox="0 0 232 40" role="img" aria-label={title} className={`w-auto ${className}`} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`lg${id}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#C0C0C0" />
          <stop offset=".55" stopColor="#E8E8E8" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>
      <text
        x="0"
        y="32"
        fontFamily="Unbounded, Michroma, sans-serif"
        fontWeight="500"
        fontSize="34"
        fill={`url(#lg${id})`}
        textLength="196"
        lengthAdjust="spacing"
      >
        REVO
      </text>
      <text x="204" y="14" fontFamily="Unbounded, Michroma, sans-serif" fontWeight="400" fontSize="15" fill="#C0C0C0">
        ®
      </text>
    </svg>
  )
}
