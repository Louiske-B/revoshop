import { useEffect, useState } from 'react'
import GarmentRender from '@/assets/products/Garments'
import { imagesFor } from '@/data/products'

/**
 * One product image slot. Accepts either a generated render ({ render: 'front' })
 * or a real photo path ('/products/<slug>/front.jpg'). Shows a skeleton while loading.
 */
export default function ProductImage({ product, colorName, index = 0, className = '', eager = false, bare = false }) {
  const color = product.colors.find((c) => c.name === colorName) || product.colors[0]
  const list = imagesFor(product, color.name)
  const entry = list[Math.min(index, list.length - 1)]
  const isPhoto = typeof entry === 'string'
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (isPhoto) return undefined
    const t = setTimeout(() => setLoaded(true), 350)
    return () => clearTimeout(t)
  }, [isPhoto])

  const view = index === 0 ? 'front' : index === 1 ? 'back' : `view ${index + 1}`
  const alt = `${product.name} in ${color.name}, ${view} view`

  return (
    <div className={`relative h-full w-full overflow-hidden ${bare ? '' : 'bg-revo-charcoal'} ${className}`}>
      {!bare && (
        <div className={`skeleton absolute inset-0 transition-opacity duration-500 ${loaded ? 'opacity-0' : 'opacity-100'}`} aria-hidden="true" />
      )}
      <div className={`h-full w-full transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        {isPhoto ? (
          <img
            src={entry}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <GarmentRender type={product.render} color={color.hex} view={entry.render} title={alt} bare={bare} />
        )}
      </div>
    </div>
  )
}
