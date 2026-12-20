import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import Logo from './Logo'
import { useCart } from '@/context/CartContext'
import { useWishlist } from '@/context/WishlistContext'
import { useUI } from '@/context/UIContext'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/new-drops', label: 'New Drops' },
  { to: '/about', label: 'About REVO' },
  { to: '/contact', label: 'Contact' },
]

const Badge = ({ n }) =>
  n > 0 ? (
    <span className="absolute -right-1 -top-1 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-white px-1 text-[9px] font-semibold leading-none text-revo-black">{n}</span>
  ) : null

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { menuOpen, setMenuOpen, setCartOpen, setSearchOpen } = useUI()
  const { count: cartCount } = useCart()
  const { count: wishCount } = useWishlist()
  const { pathname } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => setMenuOpen(false), [pathname, setMenuOpen])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [menuOpen, setMenuOpen])

  const iconBtn = 'relative p-2 text-white transition hover:text-revo-silver'

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="flex h-8 items-center justify-center bg-revo-black px-3 text-center text-[8px] font-medium uppercase tracking-[0.1em] text-revo-silver min-[400px]:text-[9px] min-[400px]:tracking-[0.14em] sm:text-[10px] sm:tracking-[0.25em]">
          <span className="whitespace-nowrap">Concept brand — demo website. Products not for sale.</span>
        </div>
        <nav
          aria-label="Main"
          className={`transition-colors duration-500 ${scrolled || menuOpen ? 'border-b border-white/10 bg-revo-black' : 'border-b border-transparent bg-revo-black/10 backdrop-blur-md'}`}
        >
          <div className="container-revo flex h-16 items-center justify-between md:h-20">
            <Link to="/" aria-label="REVO home"><Logo className="h-5 md:h-6" /></Link>

            <ul className="hidden items-center gap-10 lg:flex">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    end={l.end}
                    className={({ isActive }) =>
                      `relative py-2 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors hover:text-white ${isActive ? 'text-white' : 'text-white/70'}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {l.label}
                        <span className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-revo-silver transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0'}`} />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-0.5 md:gap-2">
              <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search (Ctrl+K)" className={iconBtn}><Search size={19} /></button>
              <Link to="/wishlist" aria-label={`Wishlist, ${wishCount} items`} className={iconBtn}><Heart size={19} /><Badge n={wishCount} /></Link>
              <button type="button" onClick={() => setCartOpen(true)} aria-label={`Shopping bag, ${cartCount} items`} className={iconBtn}><ShoppingBag size={19} /><Badge n={cartCount} /></button>
              <button type="button" onClick={() => setMenuOpen((o) => !o)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} className={`${iconBtn} lg:hidden`}>
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center bg-revo-black px-8 pt-24"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="space-y-1">
              {links.map((l, i) => (
                <li key={l.to} className="overflow-hidden">
                  <motion.div initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '110%' }} transition={{ duration: 0.6, delay: 0.08 * i + 0.1, ease: [0.22, 1, 0.36, 1] }}>
                    <NavLink
                      to={l.to}
                      end={l.end}
                      className={({ isActive }) => `block py-2 font-display-tight text-4xl font-light uppercase sm:text-5xl ${isActive ? 'text-white underline decoration-revo-silver decoration-1 underline-offset-8' : 'text-white/50'}`}
                    >
                      {l.label}
                    </NavLink>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="absolute bottom-8 left-8 text-[10px] uppercase tracking-[0.25em] text-white/40">
              Move different.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
