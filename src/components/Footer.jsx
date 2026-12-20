import { Link } from 'react-router-dom'
import Logo from './Logo'
import SocialLinks from './SocialLinks'

const links = [
  ['/shop', 'Shop'],
  ['/new-drops', 'New Drops'],
  ['/about', 'About REVO'],
  ['/contact', 'Contact'],
  ['/wishlist', 'Wishlist'],
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-revo-black">
      <div className="container-revo grid gap-14 py-20 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo className="h-7" />
          <p className="mt-6 font-display text-xs uppercase tracking-[0.3em] text-revo-silver">Move Different.</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">The next generation of streetwear. A concept brand — no products are for sale.</p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow mb-6">Navigate</p>
          <ul className="space-y-3 text-sm">
            {links.map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-white/70 transition hover:text-white">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow mb-6">Follow</p>
          <SocialLinks />
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-revo py-6 text-[11px] uppercase tracking-[0.18em] text-white/40">© 2026 REVO®. Concept brand — demo website.</p>
      </div>
    </footer>
  )
}
