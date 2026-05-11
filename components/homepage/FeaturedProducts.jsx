'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import ProductCard from '@/components/products/ProductCard'
import { useLanguage } from '@/lib/context/LanguageContext'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

export default function FeaturedProducts({ products }) {
  const { t } = useLanguage()
  const [first, ...rest] = products || []

  return (
    <section className="section-padding relative" style={{ backgroundColor: '#FAF7F0' }}>
      {/* Subtle texture strip at top */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(44,35,22,0.12), transparent)' }}
        aria-hidden="true"
      />

      <div className="container-custom">
        {/* Section header — split layout */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <span
              className="inline-block text-xs font-semibold tracking-[0.25em] uppercase px-3 py-1 rounded-full border mb-4"
              style={{ color: '#8B6914', borderColor: 'rgba(139,105,20,0.25)', backgroundColor: 'rgba(139,105,20,0.05)' }}
            >
              {t.featured.sectionLabel}
            </span>
            <h2
              className="font-bold"
              style={{ color: '#2C2316', fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', lineHeight: '1.15', letterSpacing: '-0.02em' }}
            >
              {t.featured.title}
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3 flex-shrink-0"
            style={{ color: '#2D5016' }}
          >
            {t.featured.viewAll}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </motion.div>

        {/* Grid: featured large card + 3 normal cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-5"
        >
          {/* Large featured card — spans 2 cols on desktop */}
          {first && (
            <div className="lg:col-span-2">
              <ProductCard product={first} index={0} variant="featured" />
            </div>
          )}
          {/* Stack of smaller cards */}
          <div className="flex flex-col gap-5">
            {rest.slice(0, 2).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i + 1} />
            ))}
          </div>
        </motion.div>

        {/* Second row — remaining cards */}
        {rest.length > 2 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-5"
          >
            {rest.slice(2).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i + 3} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
