'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import SvgWaveDivider from '@/components/ui/SvgWaveDivider'
import ProductCard from '@/components/products/ProductCard'
import SectionTitle from '@/components/ui/SectionTitle'
import { useLanguage } from '@/lib/context/LanguageContext'
import { useCart } from '@/lib/context/CartContext'

export default function ProductDetailClient({ product, related }) {
  const { lang, t } = useLanguage()
  const { addToCart } = useCart()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('benefits')
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    addToCart(product, 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  const handleBuyNow = () => {
    addToCart(product, 1)
    router.push('/checkout')
  }

  const tabs = [
    { key: 'benefits', label: t.products.benefits },
    { key: 'ingredients', label: t.products.ingredients },
    { key: 'howToUse', label: t.products.howToUse },
  ]

  return (
    <>
      {/* Product hero */}
      <section className="bg-forest grain-overlay pt-24 pb-0 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-forest-light/15 blur-3xl" />
        </div>
        <div className="container-custom pt-10 pb-0 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-cream/50 text-sm mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-cream transition-colors">
              {lang === 'bn' ? 'হোম' : 'Home'}
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/products" className="hover:text-cream transition-colors">
              {lang === 'bn' ? 'পণ্যসমূহ' : 'Products'}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-cream truncate max-w-xs">{product.name[lang]}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pb-16">
            {/* Product illustration */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center"
            >
              <div className="w-full max-w-sm aspect-square bg-forest-light/30 rounded-blob flex items-center justify-center border border-cream/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-grain opacity-[0.03]" aria-hidden="true" />
                <svg viewBox="0 0 200 240" fill="none" className="w-44 h-52 opacity-60" aria-label={product.name[lang]}>
                  <path d="M100 230 C100 230 97 215 95 205 C93 195 92 180 94 170 C95 160 100 153 100 153" stroke="#C4813A" strokeWidth="4" strokeLinecap="round"/>
                  <path d="M95 205 C85 198 72 196 58 192" stroke="#C4813A" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M93 185 C107 178 118 174 130 168" stroke="#C4813A" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M100 153 C100 138 101 120 100 105 C99 90 97 78 100 60" stroke="#FAF7F0" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M99 125 C88 115 76 110 62 106" stroke="#FAF7F0" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M99 105 C112 96 125 92 138 88" stroke="#FAF7F0" strokeWidth="2.5" strokeLinecap="round"/>
                  <ellipse cx="62" cy="106" rx="22" ry="13" fill="#3d6b1e" opacity="0.7" transform="rotate(-25 62 106)"/>
                  <ellipse cx="138" cy="88" rx="22" ry="13" fill="#3d6b1e" opacity="0.7" transform="rotate(20 138 88)"/>
                  <circle cx="100" cy="58" r="12" fill="#C4813A" opacity="0.85"/>
                  <circle cx="100" cy="58" r="6" fill="#8B6914" opacity="0.8"/>
                  <circle cx="100" cy="58" r="3" fill="#FAF7F0"/>
                </svg>
              </div>
            </motion.div>

            {/* Product info */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-center text-cream"
            >
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-pale mb-3">
                {product.category}
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2" style={{ lineHeight: '1.2' }}>
                {product.name[lang]}
              </h1>
              {lang === 'bn' && (
                <p className="text-cream/50 text-sm mb-6 italic">{product.name.en}</p>
              )}

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-4xl font-bold text-terracotta">৳{product.price}</span>
                <span className="text-cream/50 text-sm">/ {product.weight}</span>
              </div>

              {/* Stock */}
              <div className="flex items-center gap-2 mb-8">
                <span className={`w-2 h-2 rounded-full ${product.stock_status === 'in_stock' ? 'bg-green-400' : 'bg-red-400'}`} />
                <span className="text-sm text-cream/70">
                  {product.stock_status === 'in_stock' ? t.products.inStock : t.products.outOfStock}
                </span>
              </div>

              {/* Description */}
              <p className="text-cream/70 text-sm md:text-base mb-8" style={{ lineHeight: '1.85' }}>
                {product.description[lang]}
              </p>

              {/* CTA */}
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock_status !== 'in_stock'}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-terracotta text-cream font-semibold rounded-full transition-all duration-300 hover:bg-terracotta-dark active:scale-95 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {added ? t.products.added : t.products.addToCart}
                  {!added && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
                    </svg>
                  )}
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={product.stock_status !== 'in_stock'}
                  className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-cream/30 text-cream font-semibold rounded-full transition-all duration-300 hover:border-cream hover:bg-cream/10 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {t.products.buyNow}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <SvgWaveDivider color="#FAF7F0" />

      {/* Tabs section */}
      <section className="bg-cream grain-overlay py-16 md:py-24">
        <div className="container-custom">
          {/* Tab buttons */}
          <div className="flex gap-2 flex-wrap mb-10 border-b border-cream-dark">
            {tabs.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`relative px-5 py-3 text-sm font-semibold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                  activeTab === tab.key ? 'text-forest' : 'text-warmBrown/50 hover:text-warmBrown'
                }`}
              >
                {tab.label}
                {activeTab === tab.key && (
                  <motion.span
                    layoutId="tab-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-forest"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="max-w-2xl"
          >
            {activeTab === 'benefits' && (
              <ul className="space-y-3">
                {product.benefits[lang].map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-forest/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 stroke-forest fill-none" viewBox="0 0 24 24" strokeWidth="2.5" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </span>
                    <span className="text-warmBrown/75 text-sm" style={{ lineHeight: '1.75' }}>{benefit}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === 'ingredients' && (
              <p className="text-warmBrown/75 text-sm" style={{ lineHeight: '1.85' }}>
                {product.ingredients[lang]}
              </p>
            )}

            {activeTab === 'howToUse' && (
              <div className="bg-cream-dark rounded-2xl p-6 border border-cream-deeper/60">
                <p className="text-warmBrown/80 text-sm" style={{ lineHeight: '1.9' }}>
                  {product.how_to_use[lang]}
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <>
          <SvgWaveDivider color="#F0EAD6" />
          <section className="bg-cream-dark grain-overlay py-16 md:py-24">
            <div className="container-custom">
              <SectionTitle
                label={lang === 'bn' ? 'আরও দেখুন' : 'See More'}
                title={t.products.relatedProducts}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
                {related.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </div>
          </section>
          <SvgWaveDivider color="#2D5016" />
        </>
      )}
    </>
  )
}
