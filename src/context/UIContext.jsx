import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'

const UIContext = createContext(null)

/** Drawer / overlay visibility and toast notifications (no persistence). */
export function UIProvider({ children }) {
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [toasts, setToasts] = useState([])
  const id = useRef(0)

  const toast = useCallback((message) => {
    const t = ++id.current
    setToasts((p) => [...p.slice(-2), { id: t, message }])
    setTimeout(() => setToasts((p) => p.filter((x) => x.id !== t)), 2800)
  }, [])

  const value = useMemo(
    () => ({ cartOpen, setCartOpen, searchOpen, setSearchOpen, menuOpen, setMenuOpen, toasts, toast }),
    [cartOpen, searchOpen, menuOpen, toasts, toast],
  )
  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export const useUI = () => useContext(UIContext)
