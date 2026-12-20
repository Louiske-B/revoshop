import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, X } from 'lucide-react'
import ProductImage from './ProductImage'
import ColorSelector from './ColorSelector'
import SizeSelector from './SizeSelector'
import DemoBadge from './DemoBadge'
import { useCart } from '@/context/CartContext'
import { useWishlist } from '@/context/WishlistContext'
import { useUI } from '@/context/UIContext'
import { formatPrice } from '@/data/products'

export default function ProductCard({ product, initialColor }) {
  const [color, setColor] = useState(initialColor || product.colors[0].name)
  const [picking, setPicking] = useState(false)
  const { addItem } = useCart()
  const { has, toggle } = useWishlist()
  const { toast } = useUI()
  const wished = has(product.slug)

  const quickAdd = (size) => {
    addItem(product.slug, color, size, 1)
    toast(`${product.name} (${size}) added to bag`)
    setPicking(false)
  }

  return (
    <article className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden bg-revo-charcoal">
        <Link to={`/product/${product.slug}`} className="absolute inset-0 z-10" aria-label={`View ${product.name}`} />
        {/* crossfade: front → back on hover */}
        <div className="absolute inset-0 transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]">
          <ProductImage product={product} colorName={color} index={0} />
          <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <ProductImage product={product} colorName={color} index={1} />
          </div>
        </div>

        <span className="absolute left-4 top-4 z-20 text-[9px] uppercase tracking-[0.28em] text-revo-silver">{product.drop}</span>

        <button
          type="button"
          onClick={() => {
            toggle(product.slug)
            toast(wished ? 'Removed from wishlist' : 'Saved to wishlist')
          }}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={wished}
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center text-white transition hover:scale-110"
        >
          <Heart size={18} className={wished ? 'fill-white' : ''} />
        </button>

        <div className="absolute inset-x-0 bottom-0 z-20 p-3">
          <AnimatePresence mode="wait" initial={false}>
            {picking ? (
              <motion.div
                key="picker"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                className="border border-white/20 bg-revo-black/95 p-4 backdrop-blur"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-revo-silver">Select size</span>
                  <button type="button" onClick={() => setPicking(false)} aria-label="Close size picker">
                    <X size={14} />
                  </button>
                </div>
                <SizeSelector sizes={product.sizes} value={null} onChange={quickAdd} compact />
              </motion.div>
            ) : (
              <motion.button
                key="add"
                type="button"
                onClick={() => setPicking(true)}
                className="w-full border border-white/30 bg-revo-black/70 py-3 font-display text-[10px] uppercase tracking-[0.22em] backdrop-blur transition-all duration-300 hover:bg-white hover:text-revo-black md:translate-y-2 md:opacity-0 md:focus-visible:translate-y-0 md:focus-visible:opacity-100 md:group-hover:translate-y-0 md:group-hover:opacity-100"
              >
                Add to bag
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <h3 className="text-sm font-medium tracking-wide">
            <Link to={`/product/${product.slug}`} className="hover:text-revo-silver">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-white/70">
            {formatPrice(product.price)}
            <DemoBadge />
          </p>
        </div>
        <ColorSelector colors={product.colors} value={color} onChange={setColor} size="sm" className="shrink-0 sm:pt-0.5" />
      </div>
    </article>
  )
}
