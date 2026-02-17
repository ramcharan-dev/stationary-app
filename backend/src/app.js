import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import morgan from 'morgan'
import { findProductById, products } from './data/products.js'

const app = express()

const TAX_RATE = 0.18
const SHIPPING_CENTS = 14900
const FREE_SHIPPING_THRESHOLD_CENTS = 299900

const toCents = (value) => Math.round(Number(value) * 100)
const fromCents = (value) => Number((value / 100).toFixed(2))

app.use(helmet())
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(',') ?? '*',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
  }),
)
app.use(express.json({ limit: '50kb' }))
app.use(morgan('tiny'))

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' })
})

app.get('/products', (req, res) => {
  res.status(200).json({ products })
})

const validateCart = (cart) => {
  if (!Array.isArray(cart) || cart.length === 0) {
    return { isValid: false, message: 'Cart must include at least one item.' }
  }

  if (cart.length > 50) {
    return { isValid: false, message: 'Cart has too many line items.' }
  }

  return { isValid: true }
}

app.post('/checkout', (req, res) => {
  const { cart, customer } = req.body ?? {}
  const validation = validateCart(cart)

  if (!validation.isValid) {
    return res.status(400).json({ message: validation.message })
  }

  let subtotalCents = 0
  const lineItems = []

  for (const entry of cart) {
    const productId = entry?.id
    const quantity = Number(entry?.quantity)

    if (!productId || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      return res.status(400).json({ message: `Invalid item payload for ${productId ?? 'unknown item'}.` })
    }

    const product = findProductById(productId)

    if (!product) {
      return res.status(400).json({ message: `Unknown product id: ${productId}` })
    }

    const lineTotalCents = toCents(product.price) * quantity
    subtotalCents += lineTotalCents

    lineItems.push({
      id: product.id,
      name: product.name,
      unitPrice: product.price,
      quantity,
      lineTotal: fromCents(lineTotalCents),
    })
  }

  const taxCents = Math.round(subtotalCents * TAX_RATE)
  const shippingCents = subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS ? 0 : SHIPPING_CENTS
  const totalCents = subtotalCents + taxCents + shippingCents

  const orderId = `INK-${Date.now().toString(36).toUpperCase()}`

  return res.status(200).json({
    orderId,
    customer: {
      fullName: typeof customer?.fullName === 'string' ? customer.fullName.slice(0, 120) : '',
      email: typeof customer?.email === 'string' ? customer.email.slice(0, 120) : '',
    },
    currency: 'INR',
    subtotal: fromCents(subtotalCents),
    tax: fromCents(taxCents),
    shipping: fromCents(shippingCents),
    total: fromCents(totalCents),
    lineItems,
  })
})

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({ message: 'Invalid JSON body.' })
  }

  console.error(err)
  return res.status(500).json({ message: 'Unexpected server error.' })
})

export default app
