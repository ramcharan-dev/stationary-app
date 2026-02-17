import { motion } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import { useProductStore } from '../context/ProductContext'

const MotionHeader = motion.header

const Navbar = () => {
  const cartCount = useProductStore((state) =>
    state.cart.reduce((sum, item) => sum + item.quantity, 0),
  )
  const setCartOpen = useProductStore((state) => state.setCartOpen)

  return (
    <MotionHeader
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-40 border-b border-charcoal/10 bg-cream/90 backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <div>
          <p className="font-display text-sm uppercase tracking-[0.45em] text-charcoal/70">Bharat Atelier</p>
          <h1 className="font-display text-2xl text-charcoal">Kagaz & Kalam</h1>
        </div>

        <div className="hidden items-center gap-8 text-sm font-medium text-charcoal/80 md:flex">
          <a href="#products" className="transition-colors hover:text-gold">
            Collection
          </a>
          <a href="#craft" className="transition-colors hover:text-gold">
            Craft
          </a>
          <a href="#checkout" className="transition-colors hover:text-gold">
            Checkout
          </a>
        </div>

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="group relative inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-white/80 px-4 py-2 text-sm font-semibold text-charcoal shadow-sm transition-all hover:border-gold/60 hover:shadow"
          aria-label="Open cart"
        >
          <ShoppingBag size={16} className="transition-transform group-hover:-translate-y-0.5" />
          Cart
          <span className="inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-charcoal px-1 text-xs text-cream">
            {cartCount}
          </span>
        </button>
      </nav>
    </MotionHeader>
  )
}

export default Navbar
