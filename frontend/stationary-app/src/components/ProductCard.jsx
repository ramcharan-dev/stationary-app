import { motion } from 'framer-motion'
import { Eye, ShoppingCart } from 'lucide-react'
import { useProductStore } from '../context/ProductContext'
import { formatCurrency } from '../utils/format'

const MotionArticle = motion.article

const badgeStyles = {
  'New Arrival': 'bg-emerald-500/95 text-white',
  'Limited Edition': 'bg-gold text-charcoal',
}

const ProductCard = ({ product }) => {
  const addToCart = useProductStore((state) => state.addToCart)
  const openQuickView = useProductStore((state) => state.openQuickView)

  return (
    <MotionArticle
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-3xl border border-charcoal/10 bg-white/75 p-4 shadow-sm transition-shadow hover:shadow-luxury"
    >
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={product.image}
          alt={product.name}
          className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {product.badge ? (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] ${badgeStyles[product.badge] ?? 'bg-charcoal text-cream'}`}
          >
            {product.badge}
          </span>
        ) : null}
      </div>

      <div className="pt-5">
        <p className="text-xs uppercase tracking-[0.24em] text-charcoal/60">{product.category}</p>
        <div className="mt-2 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl text-charcoal">{product.name}</h3>
            <p className="mt-1 text-sm text-charcoal/70">{product.description}</p>
          </div>
          <p className="font-display text-2xl text-gold">{formatCurrency(product.price)}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => openQuickView(product)}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal/20 bg-white px-3 py-2 text-sm font-medium text-charcoal transition hover:border-charcoal/40"
        >
          <Eye size={16} />
          Quick View
        </button>
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-3 py-2 text-sm font-semibold text-cream transition hover:bg-ink"
        >
          <ShoppingCart size={16} />
          Add to Cart
        </button>
      </div>
    </MotionArticle>
  )
}

export default ProductCard
