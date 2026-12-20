/**
 * REVO® product catalogue (concept brand — nothing here is for sale).
 *
 * IMAGES
 * `images` is a list of entries, one per gallery slot.
 *   - '/products/<file>.jpg'        → a real photo placed in /public/products/
 *   - { render: 'front' | 'back' }  → generated SVG studio render (colour follows the swatch)
 * If a photo file is missing (or fails to load) the SVG render is shown instead, so nothing breaks.
 * A colour can carry its own photos: colors: [{ name, hex, images: ['/products/...'] }].
 */

export const products = [
  {
    id: 'revo-001',
    slug: 'revo-essential-tshirt',
    name: 'REVO Essential T-Shirt',
    price: 24.99,
    colors: [{ name: 'Black', hex: '#080808' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description:
      'A heavyweight oversized tee with dropped shoulders and a small, minimal REVO® mark on the chest. Quiet, structured, and made to be worn every day.',
    details: {
      fabric: '100% organic cotton, 240 gsm heavyweight jersey',
      fit: 'Oversized fit with dropped shoulders. Size down for a regular fit.',
      care: 'Machine wash cold, inside out. Do not tumble dry. Iron low on reverse.',
    },
    drop: 'DROP 001',
    category: 'tees',
    render: 'tees',
    featured: false,
    image: '/products/revo-essential-tshirt.jpg',
    images: ['/products/revo-essential-tshirt.jpg'],
  },
  {
    id: 'revo-002',
    slug: 'revo-white-tshirt',
    name: 'REVO White T-Shirt',
    price: 24.99,
    colors: [{ name: 'White', hex: '#FFFFFF' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description:
      'A boxy heavyweight tee with a thick ribbed collar, a small black chest logo and a tiny metal label at the hem. Clean white, built with weight.',
    details: {
      fabric: '100% organic cotton, 260 gsm heavyweight jersey, ribbed collar',
      fit: 'Boxy fit, cropped slightly shorter through the body. True to size.',
      care: 'Machine wash cold with whites. Do not bleach. Do not tumble dry.',
    },
    drop: 'DROP 001',
    category: 'tees',
    render: 'tee-boxy',
    featured: false,
    image: '/products/revo-white-tshirt.jpg',
    images: ['/products/revo-white-tshirt.jpg'],
  },
  {
    id: 'revo-003',
    slug: 'revo-oversized-hoodie',
    name: 'REVO Oversized Hoodie',
    price: 49.99,
    colors: [{ name: 'Washed Black', hex: '#2B2B2B' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description:
      'A vintage-washed oversized hoodie with a faded, lived-in finish. A large white REVO® logo across the back, ribbed cuffs and hem, and a heavy brushed interior.',
    details: {
      fabric: '85% cotton, 15% recycled polyester, 450 gsm brushed fleece, garment washed',
      fit: 'Oversized fit with dropped shoulders. Size down for a regular fit.',
      care: 'Machine wash cold with similar colours. Wash inside out. Dry flat.',
    },
    drop: 'DROP 001',
    category: 'hoodies',
    render: 'hoodie-washed',
    featured: false,
    image: '/products/revo-oversized-hoodie.jpg',
    images: ['/products/revo-oversized-hoodie.jpg'],
  },
  {
    id: 'revo-004',
    slug: 'revo-tracksuit',
    name: 'REVO Tracksuit',
    price: 89.99,
    colors: [{ name: 'Black', hex: '#080808' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description:
      'The hero set of DROP 001. A nylon track jacket with a stand-up collar and curved white piping, matched with drawstring pants. Elastic cuffs, toggle hems, sharp lines.',
    details: {
      fabric: '100% recycled nylon shell, soft mesh lining',
      fit: 'Regular fit jacket, relaxed tapered pants. True to size.',
      care: 'Machine wash cold, zip closed. Do not tumble dry. Do not iron piping.',
    },
    drop: 'DROP 001',
    category: 'sets',
    render: 'tracksuit',
    featured: true,
    image: '/products/revo-tracksuit.jpg',
    images: ['/products/revo-tracksuit.jpg'],
  },
]

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'tees', label: 'Tees' },
  { id: 'hoodies', label: 'Hoodies' },
  { id: 'sets', label: 'Sets' },
]

export const getProduct = (slug) => products.find((p) => p.slug === slug)
export const heroProduct = products.find((p) => p.featured)

/** €24,99 — Belgian/Dutch notation */
export const formatPrice = (n) => `€${(Math.round(n * 100) / 100).toFixed(2).replace('.', ',')}`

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
