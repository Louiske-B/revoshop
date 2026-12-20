import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getProduct } from '@/data/products'

const WishlistContext = createContext(null)
const KEY = 'revo-wishlist'

const load = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(raw) ? raw.filter((s) => typeof s === 'string' && getProduct(s)) : []
  } catch {
    return []
  }
}

export function WishlistProvider({ children }) {
  const [slugs, setSlugs] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(slugs))
    } catch {
      /* storage unavailable */
    }
  }, [slugs])

  const has = useCallback((slug) => slugs.includes(slug), [slugs])
  const toggle = useCallback(
    (slug) => setSlugs((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : [...p, slug])),
    [],
  )
  const remove = useCallback((slug) => setSlugs((p) => p.filter((s) => s !== slug)), [])

  const value = useMemo(
    () => ({ slugs, products: slugs.map(getProduct), count: slugs.length, has, toggle, remove }),
    [slugs, has, toggle, remove],
  )
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export const useWishlist = () => useContext(WishlistContext)
