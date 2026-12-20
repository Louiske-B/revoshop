const Svg = ({ children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]" aria-hidden="true" focusable="false">
    {children}
  </svg>
)

export const socials = [
  { name: 'Instagram', icon: <Svg><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".6" fill="currentColor" /></Svg> },
  { name: 'TikTok', icon: <Svg><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" /><path d="M14 3c.3 2.6 2 4.2 5 4.4" /></Svg> },
  { name: 'X', icon: <Svg><path d="M4 4l16 16M20 4L4 20" /></Svg> },
  { name: 'YouTube', icon: <Svg><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10.5 9.5v5l4.5-2.5z" fill="currentColor" /></Svg> },
]

/** Placeholder social links ("#"). */
export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {socials.map((s) => (
        <li key={s.name}>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            aria-label={`REVO on ${s.name} (placeholder link)`}
            className="flex h-10 w-10 items-center justify-center border border-white/20 text-revo-silver transition hover:border-white hover:text-white"
          >
            {s.icon}
          </a>
        </li>
      ))}
    </ul>
  )
}
