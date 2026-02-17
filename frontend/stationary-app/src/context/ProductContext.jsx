/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from 'react'
import { create } from 'zustand'

const TAX_RATE = 0.18
const SHIPPING_FEE = 149
const FREE_SHIPPING_THRESHOLD = 2999

export const pricingFromSubtotal = (subtotal) => {
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE
  const tax = subtotal * TAX_RATE

  return {
    subtotal,
    tax,
    shipping,
    total: subtotal + tax + shipping,
  }
}

const useProductStoreBase = create((set, get) => ({
  products: [],
  cart: [],
  isCartOpen: false,
  quickViewProduct: null,
  setProducts: (products) => set({ products }),
  addToCart: (product) => {
    const cart = get().cart
    const existing = cart.find((item) => item.id === product.id)

    if (existing) {
      set({
        cart: cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      })
      return
    }

    set({
      cart: [
        ...cart,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
          category: product.category,
        },
      ],
    })
  },
  removeFromCart: (id) => set({ cart: get().cart.filter((item) => item.id !== id) }),
  updateQuantity: (id, quantity) => {
    if (quantity <= 0) {
      set({ cart: get().cart.filter((item) => item.id !== id) })
      return
    }

    set({
      cart: get().cart.map((item) => (item.id === id ? { ...item, quantity } : item)),
    })
  },
  clearCart: () => set({ cart: [] }),
  setCartOpen: (isCartOpen) => set({ isCartOpen }),
  openQuickView: (quickViewProduct) => set({ quickViewProduct }),
  closeQuickView: () => set({ quickViewProduct: null }),
  getCartCount: () => get().cart.reduce((sum, item) => sum + item.quantity, 0),
  getSubtotal: () => get().cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
}))

const ProductContext = createContext(useProductStoreBase)

export const ProductProvider = ({ children }) => (
  <ProductContext.Provider value={useProductStoreBase}>{children}</ProductContext.Provider>
)

export const useProductStore = (selector) => {
  const store = useContext(ProductContext)

  if (!store) {
    throw new Error('useProductStore must be used within ProductProvider')
  }

  return store(selector)
}
