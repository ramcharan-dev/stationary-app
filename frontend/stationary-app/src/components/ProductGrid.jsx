import { motion } from 'framer-motion'
import ProductCard from './ProductCard'

const MotionDiv = motion.div

const ProductGrid = ({ products }) => (
  <section id="products" className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
    <MotionDiv
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      className="mb-12"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-charcoal/60">Curated Collection</p>
      <h2 className="mt-3 font-display text-4xl text-charcoal md:text-5xl">Luxury Tools for Thoughtful Writing</h2>
      <div className="gold-divider mt-6 h-px w-full" />
    </MotionDiv>

    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </section>
)

export default ProductGrid
