/**
 * REVO® product catalogue (concept brand — nothing here is for sale).
 *
 * IMAGES
 * `images` is a list of entries, one per gallery slot (front, back, ...).
 *   - { render: 'front' | 'back' }  → generated SVG studio render (colour follows the selected swatch)
 *   - '/products/<slug>/front.jpg'  → a real photo placed in /public/products/<slug>/
 * A colour can also carry its own photos: colors: [{ name, hex, images: ['/products/<slug>/black-1.jpg'] }].
 * Colour-specific images win over the product-level `images`. See README.md.
 */

const RENDERS = [{ render: 'front' }, { render: 'back' }]

export const products = [
  {
    id: 'revo-001',
    slug: 'revo-essential-t-shirt',
    name: 'REVO Essential T-Shirt',
    price: 45,
    colors: [
      { name: 'Black', hex: '#080808' },
      { name: 'Charcoal', hex: '#242424' },
      { name: 'Silver Grey', hex: '#C0C0C0' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description:
      'The foundation of the collection. A heavyweight tee with a clean, structured neckline and a quiet REVO® mark on the chest. Cut boxy, worn every day.',
    details: {
      fabric: '100% organic cotton, 240 gsm heavyweight jersey',
      fit: 'Relaxed boxy fit. Model is 185 cm and wears a size M.',
      care: 'Machine wash cold, inside out. Do not tumble dry. Iron low on reverse.',
    },
    drop: 'DROP 001',
    category: 'tees',
    render: 'tees',
    featured: false,
    images: RENDERS,
  },
  {
    id: 'revo-002',
    slug: 'revo-oversized-hoodie',
    name: 'REVO Oversized Hoodie',
    price: 95,
    colors: [
      { name: 'Black', hex: '#080808' },
      { name: 'Charcoal', hex: '#242424' },
      { name: 'Silver Grey', hex: '#C0C0C0' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Dropped shoulders, a deep hood and a heavy brushed interior. The oversized silhouette that defines the REVO® wardrobe, with a tonal chest mark and a large back print.',
    details: {
      fabric: '85% cotton, 15% recycled polyester, 450 gsm brushed fleece',
      fit: 'Oversized fit with dropped shoulders. Size down for a regular fit.',
      care: 'Machine wash cold with similar colours. Do not bleach. Dry flat.',
    },
    drop: 'DROP 001',
    category: 'hoodies',
    render: 'hoodies',
    featured: false,
    images: RENDERS,
  },
  {
    id: 'revo-003',
    slug: 'revo-zip-up-hoodie',
    name: 'REVO Zip-Up Hoodie',
    price: 110,
    colors: [
      { name: 'Futuristic Grey', hex: '#9A9A9C' },
      { name: 'Black', hex: '#080808' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description:
      'The hero piece of DROP 001. A technical, panelled zip-up in Futuristic Grey with a polished silver zipper, welded pocket zips and clean architectural seams. Built to look like what comes next.',
    details: {
      fabric: '80% cotton, 20% technical polyester, 420 gsm bonded fleece',
      fit: 'Tailored-relaxed fit with articulated sleeves. True to size.',
      care: 'Machine wash cold, zip closed. Do not tumble dry. Do not iron hardware.',
    },
    drop: 'DROP 001',
    category: 'hoodies',
    render: 'zip',
    featured: true,
    images: RENDERS,
  },
  {
    id: 'revo-004',
    slug: 'revo-cargo-pants',
    name: 'REVO Cargo Pants',
    price: 120,
    colors: [
      { name: 'Black', hex: '#080808' },
      { name: 'Charcoal', hex: '#242424' },
    ],
    sizes: ['28', '30', '32', '34', '36'],
    description:
      'Utility, refined. Structured cargo pants with articulated knees, flap pockets with silver snaps and an adjustable tapered ankle. Heavy twill that holds its shape.',
    details: {
      fabric: '98% cotton, 2% elastane, 320 gsm brushed twill',
      fit: 'Straight through the thigh, tapered ankle. True to size.',
      care: 'Machine wash cold. Do not bleach. Tumble dry low.',
    },
    drop: 'DROP 001',
    category: 'bottoms',
    render: 'bottoms',
    featured: false,
    images: RENDERS,
  },
]

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'tees', label: 'Tees' },
  { id: 'hoodies', label: 'Hoodies' },
  { id: 'bottoms', label: 'Bottoms' },
]

export const getProduct = (slug) => products.find((p) => p.slug === slug)
export const heroProduct = products.find((p) => p.featured)
export const formatPrice = (n) => `€${n}`

export const allColors = Array.from(
  products
    .flatMap((p) => p.colors)
    .reduce((m, c) => m.set(c.name, c), new Map())
    .values(),
)

export const allSizes = Array.from(new Set(products.flatMap((p) => p.sizes)))

/** Resolve the image entries for a product + colour name */
export const imagesFor = (product, colorName) => {
  const color = product.colors.find((c) => c.name === colorName) || product.colors[0]
  return color.images?.length ? color.images : product.images
}
