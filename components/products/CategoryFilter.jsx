'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ProductCard from '@/components/products/ProductCard'
import { useLanguage } from '@/lib/context/LanguageContext'

export default function CategoryFilter({ products, categories }) {
  const { lang, t } = useLanguage()
  const [active, setActive] = useState('all')
  const scrollRef = useRef(null)

  const filtered = active === 'all'
    ? products
    : products.filter(p => p.category === active)

  const tabs = [
    { key: 'all', label: t.products?.filterAll || 'সব পণ্য', count: products.length },
    ...categories.map(cat => ({
      key:   cat.slug,
      label: cat.name[lang],
      count: products.filter(p => p.category === cat.slug).length,
    })),
  ]

  return (
    <div>
      {/* ── Filter strip ──────────────────────────────────── */}
      <div className="relative mb-8 md:mb-10">
        <div
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto pb-1"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {tabs.map(tab => {
            const isActive = active === tab.key
            return (
              <button
                key={tab.key}
                onClick={() => setActive(tab.key)}
                className="relative flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                style={isActive
                  ? { backgroundColor: '#2D5016', color: '#FAF7F0', boxShadow: '0 2px 8px rgba(45,80,22,0.28)' }
                  : { backgroundColor: 'rgba(44,35,22,0.06)', color: 'rgba(44,35,22,0.65)' }
                }
              >
                <span>{tab.label}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center"
                  style={isActive
                    ? { backgroundColor: 'rgba(250,247,240,0.2)', color: '#FAF7F0' }
                    : { backgroundColor: 'rgba(44,35,22,0.08)', color: 'rgba(44,35,22,0.45)' }
                  }
                >
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>
        {/* Fade hint for scroll */}
        <div className="absolute right-0 top-0 bottom-1 w-10 pointer-events-none md:hidden"
          style={{ background: 'linear-gradient(to right, transparent, rgba(250,247,240,0.95))' }} />
      </div>

      {/* ── Result count ─────────────────────────────────── */}
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm" style={{ color: 'rgba(44,35,22,0.45)' }}>
          {filtered.length} {lang === 'bn' ? 'টি পণ্য' : 'products found'}
        </p>
        {active !== 'all' && (
          <button
            onClick={() => setActive('all')}
            className="text-xs font-medium flex items-center gap-1 transition-opacity hover:opacity-70"
            style={{ color: '#2D5016' }}
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
            {lang === 'bn' ? 'ফিল্টার সরান' : 'Clear filter'}
          </button>
        )}
      </div>

      {/* ── Product grid ─────────────────────────────────── */}
      <AnimatePresence mode="popLayout">
        {filtered.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <svg className="w-14 h-14 mb-4 opacity-20" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <p className="font-semibold text-sm" style={{ color: 'rgba(44,35,22,0.4)' }}>
              {lang === 'bn' ? 'এই বিভাগে কোনো পণ্য নেই' : 'No products in this category'}
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            layout
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5"
          >
            <AnimatePresence>
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id || product.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, delay: Math.min(i * 0.04, 0.2) }}
                  className="flex"
                >
                  <div className="w-full">
                    <ProductCard product={product} index={i} />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
