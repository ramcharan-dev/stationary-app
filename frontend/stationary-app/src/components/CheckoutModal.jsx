import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, ChevronLeft, LoaderCircle, X } from 'lucide-react'
import { postCheckout } from '../api/client'
import { pricingFromSubtotal, useProductStore } from '../context/ProductContext'
import { formatCurrency } from '../utils/format'

const MotionButton = motion.button
const MotionSection = motion.section

const initialCustomer = {
  fullName: '',
  email: '',
  address: '',
  city: '',
  country: 'India',
}

const initialPayment = {
  cardholder: '',
  cardNumber: '',
  expiry: '',
  cvc: '',
}

const CheckoutModal = ({ isOpen, onClose }) => {
  const cart = useProductStore((state) => state.cart)
  const clearCart = useProductStore((state) => state.clearCart)

  const [step, setStep] = useState(1)
  const [customer, setCustomer] = useState(initialCustomer)
  const [payment, setPayment] = useState(initialPayment)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [checkoutError, setCheckoutError] = useState('')
  const [result, setResult] = useState(null)

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const localPricing = useMemo(() => pricingFromSubtotal(subtotal), [subtotal])

  useEffect(() => {
    if (isOpen) {
      return
    }

    setStep(1)
    setCheckoutError('')
    setCustomer(initialCustomer)
    setPayment(initialPayment)
    setResult(null)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || cart.length > 0 || step === 4) {
      return
    }

    onClose()
  }, [cart.length, isOpen, onClose, step])

  const canMoveToReview =
    customer.fullName.trim().length > 1 &&
    customer.email.includes('@') &&
    customer.address.trim().length > 4 &&
    customer.city.trim().length > 1

  const canPay =
    payment.cardholder.trim().length > 1 &&
    payment.cardNumber.replace(/\s/g, '').length >= 12 &&
    payment.expiry.trim().length >= 4 &&
    payment.cvc.trim().length >= 3

  const submitCheckout = async () => {
    setCheckoutError('')
    setIsSubmitting(true)

    try {
      const payload = {
        cart: cart.map((item) => ({ id: item.id, quantity: item.quantity })),
        customer,
      }
      const response = await postCheckout(payload)
      setResult(response)
      clearCart()
      setStep(4)
    } catch (error) {
      setCheckoutError(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <MotionButton
            type="button"
            className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-label="Close checkout"
          />

          <MotionSection
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 26, scale: 0.97 }}
            transition={{ type: 'spring', damping: 24, stiffness: 240 }}
            className="fixed left-1/2 top-1/2 z-[60] w-[min(96vw,940px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl border border-charcoal/15 bg-cream shadow-luxury"
          >
            <header className="flex items-center justify-between border-b border-charcoal/10 px-6 py-4 md:px-8">
              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-charcoal/60">Secure Checkout</p>
                <h3 className="font-display text-3xl text-charcoal">Finalize Your Order</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-charcoal/20 p-2 transition hover:border-charcoal/50"
              >
                <X size={16} />
              </button>
            </header>

            <div className="grid max-h-[80vh] overflow-y-auto md:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-6 p-6 md:p-8">
                {step < 4 ? (
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/55">
                    <span className={`${step >= 1 ? 'text-gold' : ''}`}>1 Details</span>
                    <span>/</span>
                    <span className={`${step >= 2 ? 'text-gold' : ''}`}>2 Review</span>
                    <span>/</span>
                    <span className={`${step >= 3 ? 'text-gold' : ''}`}>3 Payment</span>
                  </div>
                ) : null}

                {step === 1 ? (
                  <div className="space-y-4">
                    <h4 className="font-display text-2xl text-charcoal">Delivery Information</h4>
                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="text-sm text-charcoal/80 md:col-span-2">
                        Full Name
                        <input
                          value={customer.fullName}
                          onChange={(event) =>
                            setCustomer((prev) => ({ ...prev, fullName: event.target.value }))
                          }
                          className="mt-1 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-2.5 outline-none ring-gold/40 transition focus:ring"
                        />
                      </label>
                      <label className="text-sm text-charcoal/80 md:col-span-2">
                        Email
                        <input
                          type="email"
                          value={customer.email}
                          onChange={(event) => setCustomer((prev) => ({ ...prev, email: event.target.value }))}
                          className="mt-1 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-2.5 outline-none ring-gold/40 transition focus:ring"
                        />
                      </label>
                      <label className="text-sm text-charcoal/80 md:col-span-2">
                        Address
                        <input
                          value={customer.address}
                          onChange={(event) => setCustomer((prev) => ({ ...prev, address: event.target.value }))}
                          className="mt-1 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-2.5 outline-none ring-gold/40 transition focus:ring"
                        />
                      </label>
                      <label className="text-sm text-charcoal/80">
                        City
                        <input
                          value={customer.city}
                          onChange={(event) => setCustomer((prev) => ({ ...prev, city: event.target.value }))}
                          className="mt-1 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-2.5 outline-none ring-gold/40 transition focus:ring"
                        />
                      </label>
                      <label className="text-sm text-charcoal/80">
                        Country
                        <input
                          value={customer.country}
                          onChange={(event) => setCustomer((prev) => ({ ...prev, country: event.target.value }))}
                          className="mt-1 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-2.5 outline-none ring-gold/40 transition focus:ring"
                        />
                      </label>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      disabled={!canMoveToReview}
                      className="w-full rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-cream transition hover:bg-ink disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Continue to Review
                    </button>
                  </div>
                ) : null}

                {step === 2 ? (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <h4 className="font-display text-2xl text-charcoal">Order Review</h4>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-1 text-sm font-medium text-charcoal/70"
                      >
                        <ChevronLeft size={14} />
                        Edit details
                      </button>
                    </div>

                    <ul className="space-y-3">
                      {cart.map((item) => (
                        <li key={item.id} className="flex items-center justify-between rounded-2xl border border-charcoal/10 bg-white/70 px-4 py-3">
                          <div>
                            <p className="font-display text-xl text-charcoal">{item.name}</p>
                            <p className="text-xs uppercase tracking-[0.2em] text-charcoal/55">
                              Qty {item.quantity}
                            </p>
                          </div>
                          <p className="font-semibold text-gold">{formatCurrency(item.price * item.quantity)}</p>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="w-full rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-cream transition hover:bg-ink"
                    >
                      Continue to Payment
                    </button>
                  </div>
                ) : null}

                {step === 3 ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-display text-2xl text-charcoal">Payment</h4>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-1 text-sm font-medium text-charcoal/70"
                      >
                        <ChevronLeft size={14} />
                        Back to review
                      </button>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <label className="text-sm text-charcoal/80 md:col-span-2">
                        Cardholder Name
                        <input
                          value={payment.cardholder}
                          onChange={(event) =>
                            setPayment((prev) => ({ ...prev, cardholder: event.target.value }))
                          }
                          className="mt-1 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-2.5 outline-none ring-gold/40 transition focus:ring"
                        />
                      </label>
                      <label className="text-sm text-charcoal/80 md:col-span-2">
                        Card Number
                        <input
                          value={payment.cardNumber}
                          onChange={(event) =>
                            setPayment((prev) => ({ ...prev, cardNumber: event.target.value }))
                          }
                          className="mt-1 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-2.5 outline-none ring-gold/40 transition focus:ring"
                          placeholder="•••• •••• •••• ••••"
                        />
                      </label>
                      <label className="text-sm text-charcoal/80">
                        Expiry
                        <input
                          value={payment.expiry}
                          onChange={(event) => setPayment((prev) => ({ ...prev, expiry: event.target.value }))}
                          className="mt-1 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-2.5 outline-none ring-gold/40 transition focus:ring"
                          placeholder="MM/YY"
                        />
                      </label>
                      <label className="text-sm text-charcoal/80">
                        CVC
                        <input
                          value={payment.cvc}
                          onChange={(event) => setPayment((prev) => ({ ...prev, cvc: event.target.value }))}
                          className="mt-1 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-2.5 outline-none ring-gold/40 transition focus:ring"
                          placeholder="123"
                        />
                      </label>
                    </div>

                    {checkoutError ? (
                      <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
                        {checkoutError}
                      </p>
                    ) : null}

                    <button
                      type="button"
                      disabled={!canPay || isSubmitting}
                      onClick={submitCheckout}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-cream transition hover:bg-ink disabled:cursor-not-allowed disabled:opacity-55"
                    >
                      {isSubmitting ? <LoaderCircle size={16} className="animate-spin" /> : null}
                      {isSubmitting ? 'Processing Order...' : 'Place Order'}
                    </button>
                  </div>
                ) : null}

                {step === 4 && result ? (
                  <div className="space-y-5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
                    <div className="inline-flex rounded-full bg-emerald-100 p-2 text-emerald-600">
                      <CheckCircle2 size={20} />
                    </div>
                    <div>
                      <h4 className="font-display text-3xl text-charcoal">Order Confirmed</h4>
                      <p className="mt-1 text-sm text-charcoal/70">
                        Thank you, {customer.fullName}. Your atelier order is now being prepared.
                      </p>
                    </div>
                    <p className="text-sm text-charcoal/80">
                      Order ID: <span className="font-semibold">{result.orderId}</span>
                    </p>

                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-cream transition hover:bg-ink"
                    >
                      Continue Shopping
                    </button>
                  </div>
                ) : null}
              </div>

              <aside className="border-t border-charcoal/10 bg-white/55 p-6 md:border-l md:border-t-0 md:p-8">
                <h4 className="font-display text-2xl text-charcoal">Pricing Summary</h4>
                <dl className="mt-5 space-y-3 text-sm text-charcoal/80">
                  <div className="flex items-center justify-between">
                    <dt>Subtotal</dt>
                    <dd>{formatCurrency(result?.subtotal ?? localPricing.subtotal)}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt>GST (18%)</dt>
                    <dd>{formatCurrency(result?.tax ?? localPricing.tax)}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt>Shipping</dt>
                    <dd>
                      {result?.shipping === 0 || (!result && localPricing.shipping === 0)
                        ? 'Free Delivery'
                        : formatCurrency(result?.shipping ?? localPricing.shipping)}
                    </dd>
                  </div>
                  <div className="gold-divider h-px" />
                  <div className="flex items-center justify-between font-display text-2xl text-charcoal">
                    <dt>Total</dt>
                    <dd>{formatCurrency(result?.total ?? localPricing.total)}</dd>
                  </div>
                </dl>

                <p className="mt-6 rounded-2xl border border-charcoal/10 bg-cream/70 p-4 text-xs uppercase tracking-[0.2em] text-charcoal/60">
                  All totals are verified by the backend during final checkout.
                </p>
              </aside>
            </div>
          </MotionSection>
        </>
      ) : null}
    </AnimatePresence>
  )
}

export default CheckoutModal
