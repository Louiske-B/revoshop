/**
 * REVO® product catalogue (concept brand — nothing here is for sale).
 *
 * IMAGES
 * `images` is a list of entries, one per gallery slot.
 *   - '/products/<file>.png'        → a real photo placed in /public/products/
 *   - { render: 'front' | 'back' }  → generated SVG studio render (colour follows the swatch)
 * If a photo file is missing (or fails to load) the SVG render is shown instead, so nothing breaks.
 * A colour can carry its own photos: colors: [{ name, hex, images: ['/products/...'] }].
 */

export const products = [
  {
    id: 'revo-001',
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
    image: '/products/revo-tracksuit.png',
    images: ['/products/revo-tracksuit.png'],
  },
  {
    id: 'revo-002',
    slug: 'revo-essential-tshirt',
    name: 'REVO Essential T-Shirt',
    price: 24.99,
    colors: [{ name: 'Black', hex: '#080808' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description:
      'A heavyweight oversized tee with dropped shoulders and a small, minimal chest logo. Quiet, structured, and made to be worn every day.',
    details: {
      fabric: '100% organic cotton, 240 gsm heavyweight jersey',
      fit: 'Oversized fit with dropped shoulders. Size down for a regular fit.',
      care: 'Machine wash cold, inside out. Do not tumble dry. Iron low on reverse.',
    },
    drop: 'DROP 001',
    category: 'tees',
    render: 'tees',
    featured: false,
    image: '/products/revo-essential-tshirt.png',
    images: ['/products/revo-essential-tshirt.png'],
  },
  {
    id: 'revo-003',
    slug: 'revo-white-tshirt',
    name: 'REVO White T-Shirt',
    price: 29.99,
    colors: [{ name: 'White', hex: '#FFFFFF' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description:
      'A boxy heavyweight tee with a thick ribbed collar, a small black chest logo and a tiny metal label at the hem. Clean white, built with weight.',
    details: {
      fabric: '100% organic cotton, 260 gsm heavyweight jersey, ribbed collar',
      fit: 'Boxy fit, slightly shorter through the body. True to size.',
      care: 'Machine wash cold with whites. Do not bleach. Do not tumble dry.',
    },
    drop: 'DROP 001',
    category: 'tees',
    render: 'tee-boxy',
    featured: false,
    image: '/products/revo-white-tshirt.png',
    images: ['/products/revo-white-tshirt.png'],
  },
  {
    id: 'revo-004',
    slug: 'revo-black-hoodie',
    name: 'REVO Black Hoodie',
    price: 49.99,
    colors: [{ name: 'Black', hex: '#2B2B2B' }],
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
    image: '/products/revo-black-hoodie.png',
    images: ['/products/revo-black-hoodie.png'],
  },
  {
    id: 'revo-005',
    slug: 'revo-cargo',
    name: 'REVO Cargo',
    price: 44.99,
    colors: [{ name: 'Black', hex: '#080808' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Utility, refined. Technical cargo pants with oversized zipped flap pockets, webbing straps, a clip belt and toggle ankles. A ripstop finish that holds its shape.',
    details: {
      fabric: '98% nylon ripstop, 2% elastane',
      fit: 'Relaxed through the thigh, tapered ankle. True to size.',
      care: 'Machine wash cold. Do not bleach. Do not tumble dry.',
    },
    drop: 'DROP 001',
    category: 'bottoms',
    render: 'bottoms',
    featured: false,
    image: '/products/revo-cargo.png',
    images: ['/products/revo-cargo.png'],
  },
  {
    id: 'revo-006',
    slug: 'revo-zip-up-hoodie',
    name: 'REVO Zip-Up Hoodie',
    price: 59.99,
    colors: [{ name: 'Black', hex: '#080808' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description:
      'A heavyweight oversized zip-up in black with a polished metal zipper, curved silver piping and a REVO® mark on the chest. Technical lines on a classic staple.',
    details: {
      fabric: '80% cotton, 20% technical polyester, 420 gsm bonded fleece',
      fit: 'Oversized fit with dropped shoulders. True to size for a relaxed fit.',
      care: 'Machine wash cold, zip closed. Do not tumble dry. Do not iron hardware.',
    },
    drop: 'DROP 001',
    category: 'hoodies',
    render: 'zip',
    featured: false,
    image: '/products/revo-zip-up-hoodie.png',
    images: ['/products/revo-zip-up-hoodie.png'],
  },
  {
    id: 'revo-007',
    slug: 'revo-sweatpants',
    name: 'REVO Sweatpants',
    price: 39.99,
    colors: [{ name: 'Black', hex: '#080808' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Heavyweight sweatpants with a drawstring waist, a straight relaxed leg and ribbed cuffs. The everyday bottom for every REVO® fit.',
    details: {
      fabric: '85% cotton, 15% recycled polyester, 380 gsm brushed fleece',
      fit: 'Relaxed straight fit. True to size.',
      care: 'Machine wash cold. Tumble dry low.',
    },
    drop: 'DROP 001',
    category: 'bottoms',
    render: 'sweatpants',
    featured: false,
    image: '/products/revo-sweatpants.png',
    images: ['/products/revo-sweatpants.png'],
  },
]

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'tees', label: 'Tees' },
  { id: 'hoodies', label: 'Hoodies' },
  { id: 'bottoms', label: 'Bottoms' },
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
