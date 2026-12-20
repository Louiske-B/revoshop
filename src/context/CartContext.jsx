import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getProduct } from '@/data/products'

const CartContext = createContext(null)
const KEY = 'revo-cart'

const load = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]')
    // keep only items that still exist in the catalogue
    return Array.isArray(raw) ? raw.filter((i) => getProduct(i.slug) && i.qty > 0) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items))
    } catch {
      /* storage unavailable */
    }
  }, [items])

  const addItem = useCallback((slug, color, size, qty = 1) => {
    setItems((prev) => {
      const i = prev.findIndex((x) => x.slug === slug && x.color === color && x.size === size)
      if (i >= 0) return prev.map((x, n) => (n === i ? { ...x, qty: Math.min(10, x.qty + qty) } : x))
      return [...prev, { slug, color, size, qty }]
    })
  }, [])

  const setQty = useCallback((slug, color, size, qty) => {
    setItems((prev) =>
      prev
        .map((x) => (x.slug === slug && x.color === color && x.size === size ? { ...x, qty: Math.min(10, qty) } : x))
        .filter((x) => x.qty > 0),
    )
  }, [])

  const removeItem = useCallback((slug, color, size) => {
    setItems((prev) => prev.filter((x) => !(x.slug === slug && x.color === color && x.size === size)))
  }, [])

  const value = useMemo(() => {
    const detailed = items.map((i) => ({ ...i, product: getProduct(i.slug) }))
    return {
      items: detailed,
      count: items.reduce((n, i) => n + i.qty, 0),
      subtotal: Math.round(detailed.reduce((n, i) => n + i.product.price * i.qty, 0) * 100) / 100,
      addItem,
      setQty,
      removeItem,
    }
  }, [items, addItem, setQty, removeItem])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
