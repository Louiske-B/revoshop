import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Heart, Minus, Plus } from 'lucide-react'
import ProductGallery from '../components/ProductGallery'
import ColorSelector from '../components/ColorSelector'
import SizeSelector from '../components/SizeSelector'
import Accordion from '../components/Accordion'
import ProductCard from '../components/ProductCard'
import DemoBadge from '../components/DemoBadge'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import NotFound from './NotFound'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useUI } from '../context/UIContext'
import { formatPrice, getProduct, products } from '../data/products'

const TOP_GUIDE = [
  ['XS', '88–92', '66'],
  ['S', '92–96', '68'],
  ['M', '96–100', '70'],
  ['L', '100–106', '72'],
  ['XL', '106–112', '74'],
  ['XXL', '112–118', '76'],
]
const BOTTOM_GUIDE = [
  ['28', '71', '104'],
  ['30', '76', '106'],
  ['32', '81', '108'],
  ['34', '86', '110'],
  ['36', '91', '112'],
]

function SizeGuide({ bottoms }) {
  const rows = bottoms ? BOTTOM_GUIDE : TOP_GUIDE
  const head = bottoms ? ['Size', 'Waist (cm)', 'Length (cm)'] : ['Size', 'Chest (cm)', 'Length (cm)']
  return (
    <table className="w-full text-left text-xs">
      <thead>
        <tr className="text-revo-silver">
          {head.map((h) => (
            <th key={h} className="pb-3 font-medium uppercase tracking-[0.15em]">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]} className="border-t border-white/10">
            {r.map((c, i) => (
              <td key={i} className="py-2.5">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProduct(slug)
  if (!product) return <NotFound />
  return <Detail key={product.slug} product={product} />
}

function Detail({ product }) {
  const [color, setColor] = useState(product.colors[0].name)
  const [size, setSize] = useState(null)
  const [qty, setQty] = useState(1)
  const [error, setError] = useState('')
  const { addItem } = useCart()
  const { has, toggle } = useWishlist()
  const { toast, setCartOpen } = useUI()
  const wished = has(product.slug)

  const add = () => {
    if (!size) {
      setError('Please select a size')
      return
    }
    addItem(product.slug, color, size, qty)
    toast(`${product.name} added to bag`)
    setCartOpen(true)
  }

  const bottoms = product.category === 'bottoms'
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3)

  return (
    <div className="pt-32 md:pt-40">
      <div className="container-revo">
        <nav aria-label="Breadcrumb" className="mb-8 text-[11px] uppercase tracking-[0.2em] text-white/45">
          <Link to="/shop" className="hover:text-white">Shop</Link> <span className="mx-2">/</span>
          <Link to="/shop" className="hover:text-white capitalize">{product.category}</Link>
        </nav>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-20">
          <ProductGallery product={product} colorName={color} />

          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow mb-4">{product.drop}</p>
            <h1 className="font-display-tight text-3xl font-light uppercase leading-tight md:text-4xl">{product.name}</h1>
            <p className="mt-5 text-xl">
              {formatPrice(product.price)}
              <DemoBadge />
            </p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-white/45">Concept piece</p>
            <p className="mt-8 leading-relaxed text-white/70">{product.description}</p>

            <div className="mt-10 space-y-8">
              <ColorSelector colors={product.colors} value={color} onChange={setColor} showName />

              <div>
                <p className="mb-3 text-[11px] uppercase tracking-[0.25em] text-revo-silver">
                  Size {size && <span className="ml-2 text-white">{size}</span>}
                </p>
                <SizeSelector
                  sizes={product.sizes}
                  value={size}
                  error={error}
                  onChange={(s) => {
                    setSize(s)
                    setError('')
                  }}
                />
              </div>

              <div>
                <p className="mb-3 text-[11px] uppercase tracking-[0.25em] text-revo-silver">Quantity</p>
                <div className="inline-flex items-center border border-white/25">
                  <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3.5"><Minus size={14} /></button>
                  <span className="w-10 text-center text-sm" aria-live="polite">{qty}</span>
                  <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(10, q + 1))} className="p-3.5"><Plus size={14} /></button>
                </div>
              </div>

              <div className="flex gap-3">
                <Button onClick={add} className="flex-1" magnetic={false}>Add to bag</Button>
                <button
                  type="button"
                  onClick={() => {
                    toggle(product.slug)
                    toast(wished ? 'Removed from wishlist' : 'Saved to wishlist')
                  }}
                  aria-pressed={wished}
                  aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
                  className="flex h-[3.4rem] w-[3.4rem] shrink-0 items-center justify-center border border-white/30 transition hover:border-white"
                >
                  <Heart size={18} className={wished ? 'fill-white' : ''} />
                </button>
              </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">Concept brand — products not for sale. Nothing is purchased or reserved.</p>
            </div>

            <div className="mt-12">
              <Accordion
                items={[
                  {
                    title: 'Details',
                    content: (
                      <ul className="space-y-2">
                        <li><span className="text-revo-silver">Fit —</span> {product.details.fit}</li>
                        <li><span className="text-revo-silver">Drop —</span> {product.drop}</li>
                        <li><span className="text-revo-silver">Colours —</span> {product.colors.map((c) => c.name).join(', ')}</li>
                      </ul>
                    ),
                  },
                  {
                    title: 'Fabric & Care',
                    content: (
                      <ul className="space-y-2">
                        <li><span className="text-revo-silver">Fabric —</span> {product.details.fabric}</li>
                        <li><span className="text-revo-silver">Care —</span> {product.details.care}</li>
                      </ul>
                    ),
                  },
                  { title: 'Size Guide', content: <SizeGuide bottoms={bottoms} /> },
                ]}
              />
            </div>
          </div>
        </div>
      </div>

      <section className="container-revo py-28 md:py-40" aria-labelledby="related">
        <Reveal className="mb-12">
          <p className="eyebrow mb-4">More from Drop 001</p>
          <h2 id="related" className="font-display-tight text-3xl font-light uppercase md:text-5xl">You may also like</h2>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-3 lg:gap-x-6">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  )
}
