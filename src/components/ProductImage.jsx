import { useEffect, useState } from 'react'
import GarmentRender from '@/assets/products/Garments'
import { imagesFor } from '@/data/products'

/**
 * One product image slot. Accepts a real photo path ('/products/<file>.jpg') or a generated
 * render ({ render: 'front' }). If a photo is missing or fails to load, the SVG render is shown.
 * Photos use object-contain on #080808 so black and white backgrounds both work.
 */
export default function ProductImage({ product, colorName, index = 0, className = '', eager = false, bare = false }) {
  const color = product.colors.find((c) => c.name === colorName) || product.colors[0]
  const list = imagesFor(product, color.name)
  const entry = list[Math.min(index, list.length - 1)]
  const [failedSrc, setFailedSrc] = useState(null)
  const isPhoto = typeof entry === 'string' && failedSrc !== entry
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (isPhoto) return undefined
    const t = setTimeout(() => setLoaded(true), 350)
    return () => clearTimeout(t)
  }, [isPhoto])

  const label = index === 0 ? 'front' : index === 1 ? 'back' : `view ${index + 1}`
  const alt = `${product.name} in ${color.name}, ${label} view`
  const view = typeof entry === 'string' ? (index === 0 ? 'front' : 'back') : entry.render

  return (
    <div className={`relative h-full w-full overflow-hidden ${bare ? '' : 'bg-revo-black'} ${className}`}>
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
            onError={() => {
              setLoaded(false)
              setFailedSrc(entry)
            }}
            className="h-full w-full object-contain"
          />
        ) : (
          <GarmentRender type={product.render} color={color.hex} view={view} title={alt} bare={bare} />
        )}
      </div>
    </div>
  )
}
