import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import { formatCurrency } from '../utils/format'

const MotionDiv = motion.div

const HeroSection = ({ featuredProduct }) => {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])

  return (
    <section ref={heroRef} className="relative overflow-hidden bg-hero-glow">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-16 md:grid-cols-2 md:items-center md:px-10 md:pb-28 md:pt-24">
        <MotionDiv initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="mb-4 w-fit rounded-full border border-gold/30 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Limited India atelier drop
          </p>
          <h2 className="font-display text-5xl leading-[1.05] text-charcoal md:text-6xl lg:text-7xl">
            Write Legacy,
            <span className="block text-gold">Crafted in India</span>
          </h2>
          <p className="mt-6 max-w-xl text-balance text-base text-charcoal/75 md:text-lg">
            Premium notebooks, fountain pens, and signature inks inspired by Indian craftsmanship and built for discerning collectors.
          </p>

          <a
            href="#products"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-cream transition hover:bg-ink"
          >
            Explore Collection
            <ArrowDownRight size={16} />
          </a>
        </MotionDiv>

        {featuredProduct ? (
          <MotionDiv
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="absolute -inset-6 rounded-[2rem] border border-gold/20 bg-gradient-to-b from-white/35 to-transparent" />
            <MotionDiv
              style={{ y: imageY }}
              className="relative overflow-hidden rounded-[2rem] border border-charcoal/10 bg-[#f6f1e8] p-4 shadow-luxury"
            >
              <img
                src={featuredProduct.image}
                alt={featuredProduct.name}
                className="h-[420px] w-full rounded-[1.5rem] object-cover"
              />

              <div className="mt-5 rounded-2xl bg-white/80 p-4 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.25em] text-charcoal/65">Featured Product</p>
                <div className="mt-2 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl text-charcoal">{featuredProduct.name}</h3>
                    <p className="text-sm text-charcoal/65">{featuredProduct.description}</p>
                  </div>
                  <p className="font-display text-2xl text-gold">{formatCurrency(featuredProduct.price)}</p>
                </div>
              </div>
            </MotionDiv>
          </MotionDiv>
        ) : null}
      </div>
    </section>
  )
}

export default HeroSection
