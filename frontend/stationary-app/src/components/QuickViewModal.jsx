import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useProductStore } from '../context/ProductContext'
import { formatCurrency } from '../utils/format'

const MotionButton = motion.button
const MotionAside = motion.aside

const QuickViewModal = () => {
  const product = useProductStore((state) => state.quickViewProduct)
  const closeQuickView = useProductStore((state) => state.closeQuickView)
  const addToCart = useProductStore((state) => state.addToCart)

  return (
    <AnimatePresence>
      {product ? (
        <>
          <MotionButton
            type="button"
            className="fixed inset-0 z-50 bg-charcoal/45 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuickView}
            aria-label="Close quick view"
          />

          <MotionAside
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 30 }}
            transition={{ type: 'spring', damping: 24, stiffness: 260 }}
            className="fixed left-1/2 top-1/2 z-[60] w-[min(92vw,820px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl border border-charcoal/10 bg-cream shadow-luxury"
          >
            <div className="grid md:grid-cols-2">
              <img src={product.image} alt={product.name} className="h-full min-h-[280px] w-full object-cover" />

              <div className="p-7 md:p-8">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-charcoal/60">{product.category}</p>
                    <h3 className="mt-2 font-display text-4xl text-charcoal">{product.name}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={closeQuickView}
                    className="rounded-full border border-charcoal/20 p-2 text-charcoal transition hover:border-charcoal/45"
                    aria-label="Close"
                  >
                    <X size={16} />
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-charcoal/75">{product.longDescription ?? product.description}</p>
                <p className="mt-6 font-display text-3xl text-gold">{formatCurrency(product.price)}</p>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(product)
                    closeQuickView()
                  }}
                  className="mt-7 w-full rounded-full bg-charcoal px-5 py-3 text-sm font-semibold text-cream transition hover:bg-ink"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </MotionAside>
        </>
      ) : null}
    </AnimatePresence>
  )
}

export default QuickViewModal
