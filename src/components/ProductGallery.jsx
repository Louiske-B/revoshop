import { useRef, useState } from 'react'
import ProductImage from './ProductImage'
import { imagesFor } from '@/data/products'

/** Main image + thumbnails (desktop, hover-zoom) / scroll-snap swiper (mobile). */
export default function ProductGallery({ product, colorName }) {
  const list = imagesFor(product, colorName)
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState(null)
  const scroller = useRef(null)
  const idx = Math.min(active, list.length - 1)

  const onScroll = () => {
    const el = scroller.current
    if (!el || !el.clientWidth) return
    setActive(Math.round(el.scrollLeft / el.clientWidth))
  }
  const go = (i) => {
    setActive(i)
    const el = scroller.current
    if (el && el.offsetParent !== null) el.scrollTo({ left: el.clientWidth * i, behavior: 'smooth' })
  }
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
  }

  return (
    <div className="min-w-0 md:flex md:items-start md:gap-4">
      {/* thumbnails */}
      <div className={`${list.length > 1 ? "md:flex" : ""} hidden shrink-0 flex-col gap-3`} role="tablist" aria-label="Product views">
        {list.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === idx}
            aria-label={`Show view ${i + 1}`}
            onClick={() => go(i)}
            className={`h-28 w-[5.6rem] overflow-hidden border transition ${i === idx ? 'border-revo-silver' : 'border-transparent opacity-60 hover:opacity-100'}`}
          >
            <ProductImage product={product} colorName={colorName} index={i} />
          </button>
        ))}
      </div>

      {/* desktop main with hover zoom */}
      <div
        className="relative hidden aspect-[4/5] min-w-0 flex-1 cursor-zoom-in overflow-hidden bg-revo-charcoal md:block"
        onMouseMove={onMove}
        onMouseLeave={() => setZoom(null)}
      >
        <div
          className="h-full w-full transition-transform duration-200 ease-out"
          style={zoom ? { transform: 'scale(1.9)', transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
        >
          <ProductImage product={product} colorName={colorName} index={idx} eager />
        </div>
      </div>

      {/* mobile swipe (scroll-snap) */}
      <div className="md:hidden">
        <div ref={scroller} onScroll={onScroll} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto" tabIndex={0} aria-label="Product images, swipe">
          {list.map((_, i) => (
            <div key={i} className="aspect-[4/5] w-full shrink-0 snap-center">
              <ProductImage product={product} colorName={colorName} index={i} eager={i === 0} />
            </div>
          ))}
        </div>
        <div className={`mt-4 justify-center gap-2 ${list.length > 1 ? "flex" : "hidden"}`}>
          {list.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to view ${i + 1}`}
              onClick={() => go(i)}
              className={`h-px w-8 transition ${i === idx ? 'bg-white' : 'bg-white/30'}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
