const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000'

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
    ...options,
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.message ?? 'Request failed')
  }

  return data
}

export const getProducts = async () => {
  const data = await request('/products')
  return data.products ?? []
}

export const postCheckout = async (payload) => request('/checkout', {
  method: 'POST',
  body: JSON.stringify(payload),
})
