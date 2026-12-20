import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import SearchOverlay from './components/SearchOverlay'
import Toaster from './components/Toaster'
import Loader from './components/Loader'
import PageTransition from './components/PageTransition'
import Home from './pages/Home'
import Shop from './pages/Shop'
import NewDrops from './pages/NewDrops'
import ProductDetail from './pages/ProductDetail'
import About from './pages/About'
import Contact from './pages/Contact'
import Wishlist from './pages/Wishlist'
import NotFound from './pages/NotFound'

const page = (el) => <PageTransition>{el}</PageTransition>

export default function App() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="flex min-h-screen flex-col bg-revo-black">
      <a href="#main" className="sr-only z-[200] bg-white px-4 py-2 text-revo-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Loader />
      <Navbar />
      <CartDrawer />
      <SearchOverlay />
      <Toaster />
      <main id="main" className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={page(<Home />)} />
            <Route path="/shop" element={page(<Shop />)} />
            <Route path="/new-drops" element={page(<NewDrops />)} />
            <Route path="/product/:slug" element={page(<ProductDetail />)} />
            <Route path="/about" element={page(<About />)} />
            <Route path="/contact" element={page(<Contact />)} />
            <Route path="/wishlist" element={page(<Wishlist />)} />
            <Route path="*" element={page(<NotFound />)} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
