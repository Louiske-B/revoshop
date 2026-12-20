import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, X } from 'lucide-react'
import ProductImage from './ProductImage'
import DemoBadge from './DemoBadge'
import { useCart } from '@/context/CartContext'
import { useUI } from '@/context/UIContext'
import { formatPrice } from '@/data/products'

export default function CartDrawer() {
  const { cartOpen, setCartOpen } = useUI()
  const { items, subtotal, count, setQty, removeItem } = useCart()

  useEffect(() => {
    if (!cartOpen) return undefined
    const onKey = (e) => e.key === 'Escape' && setCartOpen(false)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [cartOpen, setCartOpen])

  const close = () => setCartOpen(false)

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div key="bd" className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <motion.aside
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            className="fixed right-0 top-0 z-[71] flex h-full w-full max-w-md flex-col border-l border-white/10 bg-revo-black"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <h2 className="font-display text-xs uppercase tracking-[0.25em]">Bag ({count})</h2>
              <button type="button" onClick={close} aria-label="Close bag" className="p-1">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-6 text-center">
                  <p className="font-display text-sm uppercase tracking-[0.2em] text-white/60">Your bag is empty</p>
                  <Link to="/shop" onClick={close} className="btn-ghost">Explore collection</Link>
                </div>
              ) : (
                <ul className="divide-y divide-white/10">
                  {items.map((i) => {
                    const c = i.product.colors.find((x) => x.name === i.color)
                    return (
                      <li key={`${i.slug}-${i.color}-${i.size}`} className="flex gap-4 py-6">
                        <Link to={`/product/${i.slug}`} onClick={close} className="block h-28 w-[5.6rem] shrink-0">
                          <ProductImage product={i.product} colorName={i.color} />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex justify-between gap-3">
                            <Link to={`/product/${i.slug}`} onClick={close} className="text-sm font-medium hover:text-revo-silver">{i.product.name}</Link>
                            <button type="button" onClick={() => removeItem(i.slug, i.color, i.size)} aria-label={`Remove ${i.product.name}`} className="text-white/50 hover:text-white">
                              <X size={16} />
                            </button>
                          </div>
                          <p className="mt-1 flex items-center gap-2 text-xs text-white/60">
                            <span className="inline-block h-2.5 w-2.5 rounded-full border border-white/30" style={{ background: c?.hex }} />
                            {i.color} · Size {i.size}
                          </p>
                          <div className="mt-auto flex items-center justify-between pt-4">
                            <div className="flex items-center border border-white/20">
                              <button type="button" aria-label="Decrease quantity" onClick={() => setQty(i.slug, i.color, i.size, i.qty - 1)} className="p-2"><Minus size={13} /></button>
                              <span className="w-8 text-center text-xs" aria-live="polite">{i.qty}</span>
                              <button type="button" aria-label="Increase quantity" onClick={() => setQty(i.slug, i.color, i.size, i.qty + 1)} className="p-2"><Plus size={13} /></button>
                            </div>
                            <p className="text-sm">{formatPrice(i.product.price * i.qty)}<DemoBadge /></p>
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-white/10 px-6 py-6">
                <div className="mb-5 flex items-center justify-between text-sm uppercase tracking-[0.15em]">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}<DemoBadge /></span>
                </div>
                <button type="button" disabled aria-disabled="true" className="w-full cursor-not-allowed border border-white/20 px-4 py-4 font-display text-[10px] uppercase tracking-[0.2em] text-white/50">
                  Checkout coming soon — concept brand
                </button>
                <p className="mt-4 text-center text-[10px] uppercase tracking-[0.2em] text-white/35">Products not for sale · no payment is collected</p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
