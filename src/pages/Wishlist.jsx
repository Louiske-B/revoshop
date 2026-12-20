import { useState } from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import ProductImage from '../components/ProductImage'
import ColorSelector from '../components/ColorSelector'
import SizeSelector from '../components/SizeSelector'
import DemoBadge from '../components/DemoBadge'
import Reveal from '../components/Reveal'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useUI } from '../context/UIContext'
import { formatPrice } from '../data/products'

function Item({ product }) {
  const [color, setColor] = useState(product.colors[0].name)
  const [size, setSize] = useState(null)
  const [error, setError] = useState('')
  const { addItem } = useCart()
  const { remove } = useWishlist()
  const { toast } = useUI()

  const move = () => {
    if (!size) return setError('Select a size')
    addItem(product.slug, color, size, 1)
    remove(product.slug)
    toast('Moved to bag')
  }

  return (
    <article>
      <div className="relative aspect-[4/5] overflow-hidden">
        <Link to={`/product/${product.slug}`} aria-label={`View ${product.name}`} className="block h-full">
          <ProductImage product={product} colorName={color} />
        </Link>
        <button type="button" onClick={() => remove(product.slug)} aria-label={`Remove ${product.name} from wishlist`} className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center">
          <X size={18} />
        </button>
      </div>
      <div className="mt-4 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-sm font-medium">{product.name}</h3>
            <p className="mt-1 text-sm text-white/70">{formatPrice(product.price)}<DemoBadge /></p>
          </div>
          <ColorSelector colors={product.colors} value={color} onChange={setColor} size="sm" />
        </div>
        <SizeSelector
          sizes={product.sizes}
          value={size}
          error={error}
          compact
          onChange={(s) => {
            setSize(s)
            setError('')
          }}
        />
        <button type="button" onClick={move} className="btn-ghost w-full">Move to bag</button>
      </div>
    </article>
  )
}

export default function Wishlist() {
  const { products, count } = useWishlist()
  return (
    <div className="container-revo pb-32 pt-40 md:pt-52">
      <Reveal className="mb-16">
        <p className="eyebrow mb-5">Saved pieces</p>
        <h1 className="font-display-tight text-5xl font-light uppercase leading-none sm:text-7xl xl:text-9xl">Wishlist</h1>
        <p className="mt-6 text-sm uppercase tracking-[0.2em] text-white/50">{count} {count === 1 ? 'piece' : 'pieces'}</p>
      </Reveal>

      {count === 0 ? (
        <div className="border-t border-white/10 py-28 text-center">
          <p className="font-display-tight text-2xl font-light uppercase md:text-4xl">Nothing saved yet</p>
          <p className="mt-4 text-sm text-white/55">Tap the heart on any piece to save it here.</p>
          <Link to="/shop" className="btn-ghost mt-10">Explore collection</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <Item key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}
