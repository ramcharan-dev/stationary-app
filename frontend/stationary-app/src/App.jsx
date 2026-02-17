import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { LoaderCircle } from 'lucide-react'
import { getProducts } from './api/client'
import CartDrawer from './components/CartDrawer'
import CheckoutModal from './components/CheckoutModal'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import ProductGrid from './components/ProductGrid'
import QuickViewModal from './components/QuickViewModal'
import { useProductStore } from './context/ProductContext'

const MotionMain = motion.main

function App() {
  const products = useProductStore((state) => state.products)
  const setProducts = useProductStore((state) => state.setProducts)

  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setError('')
        const data = await getProducts()
        setProducts(data)
      } catch (requestError) {
        setError(requestError.message)
      } finally {
        setIsLoading(false)
      }
    }

    loadProducts()
  }, [setProducts])

  const featuredProduct = products[0]

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-charcoal/10 blur-3xl" />
      </div>

      <Navbar />

      {isLoading ? (
        <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-6">
          <div className="inline-flex items-center gap-3 rounded-full border border-charcoal/15 bg-white/70 px-6 py-3 text-sm font-medium text-charcoal/75">
            <LoaderCircle size={16} className="animate-spin" />
            Loading collection...
          </div>
        </div>
      ) : null}

      {!isLoading && error ? (
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
          <p className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600">
            Could not load products: {error}
          </p>
        </div>
      ) : null}

      {!isLoading && !error ? (
        <MotionMain initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <HeroSection featuredProduct={featuredProduct} />
          <ProductGrid products={products} />

          <section id="craft" className="mx-auto max-w-7xl px-6 pb-20 md:px-10">
            <div className="rounded-3xl border border-charcoal/10 bg-white/55 p-8 backdrop-blur md:p-10">
              <p className="text-xs uppercase tracking-[0.28em] text-charcoal/60">Indian Craftsmanship Promise</p>
              <h3 className="mt-3 font-display text-4xl text-charcoal md:text-5xl">
                Handmade details, premium materials, and reliable pan-India delivery for every order.
              </h3>
            </div>
          </section>
        </MotionMain>
      ) : null}

      <CartDrawer onCheckout={() => setIsCheckoutOpen(true)} />
      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
      <QuickViewModal />
    </div>
  )
}

export default App
