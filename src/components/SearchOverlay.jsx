import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import ProductImage from './ProductImage'
import DemoBadge from './DemoBadge'
import { useUI } from '@/context/UIContext'
import { formatPrice, products } from '@/data/products'

/** Live search by name / category. Opens with the search icon or Ctrl/Cmd + K, Esc closes. */
export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useUI()
  const [q, setQ] = useState('')
  const input = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((o) => !o)
      } else if (e.key === 'Escape') setSearchOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setSearchOpen])

  useEffect(() => {
    if (!searchOpen) {
      setQ('')
      return undefined
    }
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => input.current?.focus(), 60)
    return () => {
      clearTimeout(t)
      document.body.style.overflow = ''
    }
  }, [searchOpen])

  const results = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (!t) return []
    return products.filter((p) => [p.name, p.category, p.drop, ...p.colors.map((c) => c.name)].join(' ').toLowerCase().includes(t))
  }, [q])

  const close = () => setSearchOpen(false)

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          className="fixed inset-0 z-[80] overflow-y-auto bg-revo-black/95 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          <div className="container-revo pb-20 pt-10 md:pt-16">
            <div className="flex items-center gap-4 border-b border-white/25 pb-4">
              <Search size={22} className="shrink-0 text-revo-silver" />
              <input
                ref={input}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search REVO®"
                aria-label="Search products"
                className="w-full bg-transparent font-display text-xl font-light tracking-wide placeholder:text-white/30 focus:outline-none md:text-4xl"
              />
              <button type="button" onClick={close} aria-label="Close search" className="p-2"><X size={24} /></button>
            </div>
            <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-white/40">Try “hoodie”, “tees” or “black” · Esc to close</p>

            <div className="mt-10" aria-live="polite">
              {q.trim() && results.length === 0 && <p className="text-sm text-white/60">No results for “{q}”.</p>}
              <ul className="grid grid-cols-2 gap-5 md:grid-cols-4">
                {results.map((p) => (
                  <li key={p.slug}>
                    <Link to={`/product/${p.slug}`} onClick={close} className="group block">
                      <div className="aspect-[4/5] overflow-hidden">
                        <div className="h-full transition duration-700 group-hover:scale-105"><ProductImage product={p} /></div>
                      </div>
                      <p className="mt-3 text-sm">{p.name}</p>
                      <p className="mt-1 text-xs text-white/60">{formatPrice(p.price)}<DemoBadge /></p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
