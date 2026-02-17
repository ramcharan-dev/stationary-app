import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, Trash2, X } from 'lucide-react'
import { pricingFromSubtotal, useProductStore } from '../context/ProductContext'
import { formatCurrency } from '../utils/format'

const MotionButton = motion.button
const MotionAside = motion.aside

const CartDrawer = ({ onCheckout }) => {
  const cart = useProductStore((state) => state.cart)
  const isCartOpen = useProductStore((state) => state.isCartOpen)
  const setCartOpen = useProductStore((state) => state.setCartOpen)
  const removeFromCart = useProductStore((state) => state.removeFromCart)
  const updateQuantity = useProductStore((state) => state.updateQuantity)

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const pricing = pricingFromSubtotal(subtotal)

  return (
    <AnimatePresence>
      {isCartOpen ? (
        <>
          <MotionButton
            type="button"
            className="fixed inset-0 z-40 bg-charcoal/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
          />

          <MotionAside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 280 }}
            className="fixed right-0 top-0 z-50 flex h-screen w-full max-w-md flex-col border-l border-charcoal/15 bg-cream"
          >
            <div className="flex items-center justify-between border-b border-charcoal/10 px-6 py-5">
              <div>
                <h3 className="font-display text-3xl text-charcoal">Your Cart</h3>
                <p className="text-xs uppercase tracking-[0.24em] text-charcoal/60">Pan-India order</p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-full border border-charcoal/20 p-2 transition hover:border-charcoal/50"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-charcoal/25 bg-white/60 p-5 text-sm text-charcoal/70">
                  Your cart is empty. Add handcrafted pieces to begin checkout.
                </p>
              ) : (
                <ul className="space-y-4">
                  {cart.map((item) => (
                    <li key={item.id} className="rounded-2xl border border-charcoal/10 bg-white/75 p-3">
                      <div className="flex gap-3">
                        <img src={item.image} alt={item.name} className="h-20 w-20 rounded-xl object-cover" />

                        <div className="flex-1">
                          <p className="font-display text-xl text-charcoal">{item.name}</p>
                          <p className="text-xs uppercase tracking-[0.2em] text-charcoal/55">{item.category}</p>
                          <p className="mt-1 text-sm font-semibold text-gold">{formatCurrency(item.price)}</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="self-start rounded-full border border-charcoal/15 p-1.5 text-charcoal/60 transition hover:border-red-400 hover:text-red-500"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div className="mt-3 inline-flex items-center rounded-full border border-charcoal/20 bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-2 text-charcoal/75"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-10 text-center text-sm font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 text-charcoal/75"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-charcoal/10 bg-white/55 p-6">
              <dl className="space-y-2 text-sm text-charcoal/80">
                <div className="flex items-center justify-between">
                  <dt>Subtotal</dt>
                  <dd>{formatCurrency(pricing.subtotal)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt>GST (18%)</dt>
                  <dd>{formatCurrency(pricing.tax)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt>Shipping</dt>
                  <dd>{pricing.shipping === 0 ? 'Free Delivery' : formatCurrency(pricing.shipping)}</dd>
                </div>
                <div className="gold-divider my-2 h-px" />
                <div className="flex items-center justify-between font-display text-2xl text-charcoal">
                  <dt>Total</dt>
                  <dd>{formatCurrency(pricing.total)}</dd>
                </div>
              </dl>

              <button
                id="checkout"
                type="button"
                disabled={cart.length === 0}
                onClick={() => {
                  setCartOpen(false)
                  onCheckout()
                }}
                className="mt-5 w-full rounded-full bg-charcoal px-5 py-3 text-sm font-semibold text-cream transition hover:bg-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                Proceed to Checkout
              </button>
            </div>
          </MotionAside>
        </>
      ) : null}
    </AnimatePresence>
  )
}

export default CartDrawer
