'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/context/LanguageContext'
import { useCart } from '@/lib/context/CartContext'

function RootSvg() {
  return (
    <svg viewBox="0 0 100 120" fill="none" className="w-14 h-16 sm:w-20 sm:h-24 opacity-30" aria-hidden="true">
      <path d="M50 115 C50 100 48 88 47 76 C45 62 46 52 50 44" stroke="#2D5016" strokeWidth="3" strokeLinecap="round"/>
      <path d="M47 88 C38 84 28 82 18 78" stroke="#2D5016" strokeWidth="2" strokeLinecap="round"/>
      <path d="M46 72 C56 66 66 62 74 56" stroke="#2D5016" strokeWidth="2" strokeLinecap="round"/>
      <path d="M50 44 C50 32 51 22 50 13 C49 6 48 1 50 -2" stroke="#2D5016" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M49 30 C41 22 32 18 24 12" stroke="#2D5016" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M50 20 C59 14 68 10 76 4" stroke="#2D5016" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="50" cy="-2" r="6" fill="#C4813A" opacity="0.5"/>
      <ellipse cx="24" cy="12" rx="10" ry="6" fill="#2D5016" opacity="0.25" transform="rotate(-30 24 12)"/>
      <ellipse cx="76" cy="4" rx="10" ry="6" fill="#2D5016" opacity="0.25" transform="rotate(25 76 4)"/>
    </svg>
  )
}

const lineClamp = (n) => ({
  overflow: 'hidden',
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: n,
})

export default function ProductCard({ product, index = 0, variant = 'default' }) {
  const { lang, t } = useLanguage()
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const inStock = product.stock_status === 'in_stock'

  const handleAdd = (e) => {
    e.preventDefault()
    if (!inStock) return
    addToCart({
      id:     product.id || product._id,
      slug:   product.slug,
      name:   product.name,
      price:  product.price,
      image:  product.images?.[0] || '',
      weight: product.weight,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  /* ── Featured (horizontal) variant ─────────────────────────── */
  if (variant === 'featured') {
    return (
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="group relative rounded-3xl overflow-hidden flex flex-col md:flex-row"
        style={{ backgroundColor: '#2D5016', minHeight: '280px' }}
        whileHover={{ scale: 1.005 }}
      >
        <div className="relative md:w-2/5 aspect-[4/3] md:aspect-auto flex items-center justify-center overflow-hidden"
          style={{ background: 'radial-gradient(circle at 60% 40%, rgba(196,129,58,0.2) 0%, rgba(45,80,22,0.9) 70%)' }}>
          {product.images?.[0]
            ? <img src={product.images[0]} alt={product.name[lang]} className="w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
            : <RootSvg />}
          {!inStock && (
            <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide"
              style={{ backgroundColor: 'rgba(220,38,38,0.9)', color: '#fff' }}>
              {t.featured.outOfStock}
            </span>
          )}
        </div>
        <div className="md:w-3/5 p-6 md:p-8 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase block mb-3" style={{ color: '#C4813A' }}>
              {product.category}
            </span>
            <h3 className="font-bold mb-3" style={{ color: '#FAF7F0', fontSize: 'clamp(1.3rem, 2.5vw, 1.9rem)', lineHeight: '1.2' }}>
              <Link href={`/products/${product.slug}`} className="hover:opacity-80 transition-opacity">
                {product.name[lang]}
              </Link>
            </h3>
            {product.benefits?.[lang]?.slice(0, 2).map((b, i) => (
              <div key={i} className="flex items-start gap-2 mb-1.5">
                <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: '#C4813A' }} />
                <span className="text-xs" style={{ color: 'rgba(250,247,240,0.6)', lineHeight: '1.7' }}>{b}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-5 pt-5" style={{ borderTop: '1px solid rgba(250,247,240,0.1)' }}>
            <div>
              <span className="text-2xl font-bold" style={{ color: '#FAF7F0' }}>৳{product.price}</span>
              {product.weight && <span className="text-xs ml-1" style={{ color: 'rgba(250,247,240,0.4)' }}>/ {product.weight}</span>}
            </div>
            <button onClick={handleAdd} disabled={!inStock}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:opacity-90 active:scale-95 disabled:opacity-40"
              style={{ backgroundColor: added ? '#4ade80' : '#C4813A', color: '#FAF7F0', border: '2px solid rgba(250,247,240,0.15)' }}>
              {added
                ? <><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>{lang === 'bn' ? 'যোগ হয়েছে' : 'Added!'}</>
                : <>{t.featured.addToCart}<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></>}
            </button>
          </div>
        </div>
      </motion.article>
    )
  }

  /* ── Default grid card ──────────────────────────────────────── */
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: Math.min(index * 0.055, 0.28), ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group flex flex-col h-full rounded-2xl overflow-hidden"
      style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid rgba(44,35,22,0.09)',
        boxShadow: '0 2px 10px rgba(44,35,22,0.06)',
        transition: 'box-shadow 0.3s ease, transform 0.3s ease',
      }}
    >
      {/* Image */}
      <Link
        href={`/products/${product.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="block relative flex-shrink-0 overflow-hidden"
        style={{
          aspectRatio: '1 / 1',
          background: 'linear-gradient(145deg, rgba(45,80,22,0.06) 0%, rgba(196,129,58,0.11) 100%)',
        }}
      >
        {product.images?.[0] ? (
          <img
            src={product.images[0]}
            alt={product.name[lang]}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ transition: 'transform 0.7s ease' }}
            onLoad={e => e.target.style.transform = 'scale(1)'}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <RootSvg />
          </div>
        )}

        {/* Stock badge */}
        <span
          className="absolute top-2 right-2 font-bold rounded-full"
          style={{
            fontSize: '9px',
            padding: '2px 7px',
            ...(inStock
              ? { backgroundColor: 'rgba(45,80,22,0.85)', color: '#FAF7F0' }
              : { backgroundColor: 'rgba(220,38,38,0.85)', color: '#fff' }),
          }}
        >
          {inStock ? '● In Stock' : '✕ Sold Out'}
        </span>

      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-3 sm:p-4">

        {/* Category label */}
        <span
          className="block truncate font-bold uppercase mb-1.5"
          style={{ color: '#8B6914', fontSize: '9px', letterSpacing: '0.18em' }}
        >
          {product.category}
        </span>

        {/* Name — always 2 lines */}
        <h3
          className="font-bold leading-snug"
          style={{
            ...lineClamp(2),
            color: '#2C2316',
            fontSize: 'clamp(0.78rem, 1.9vw, 0.93rem)',
            minHeight: '2.65em',
          }}
        >
          <Link
            href={`/products/${product.slug}`}
            style={{ color: 'inherit', textDecoration: 'none' }}
            onMouseEnter={e => e.currentTarget.style.color = '#2D5016'}
            onMouseLeave={e => e.currentTarget.style.color = '#2C2316'}
          >
            {product.name[lang]}
          </Link>
        </h3>

        {/* Benefit — 1 line, hidden on mobile */}
        <p
          className="hidden sm:block mt-1.5"
          style={{
            ...lineClamp(1),
            color: 'rgba(44,35,22,0.48)',
            fontSize: '0.7rem',
            lineHeight: '1.5',
            minHeight: '1.05em',
          }}
        >
          {product.benefits?.[lang]?.[0] || ' '}
        </p>

        {/* Push price to bottom */}
        <div className="flex-1" />

        {/* Price + Add to Cart */}
        <div
          className="flex items-center justify-between gap-1.5 pt-2.5 mt-2.5"
          style={{ borderTop: '1px solid rgba(44,35,22,0.07)' }}
        >
          <div className="min-w-0 leading-none">
            <span
              className="font-bold"
              style={{ color: '#2D5016', fontSize: 'clamp(0.92rem, 2.2vw, 1.1rem)' }}
            >
              ৳{product.price}
            </span>
            {product.weight && (
              <span className="block" style={{ color: 'rgba(44,35,22,0.38)', fontSize: '9px' }}>
                / {product.weight}
              </span>
            )}
          </div>

          <button
            onClick={handleAdd}
            disabled={!inStock}
            aria-label={`Add ${product.name[lang]} to cart`}
            className="flex-shrink-0 inline-flex items-center gap-1 rounded-full font-semibold transition-all duration-300 active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed"
            style={{
              backgroundColor: added ? '#2D5016' : '#C4813A',
              color: '#FAF7F0',
              fontSize: 'clamp(9px, 1.7vw, 11px)',
              padding: 'clamp(5px, 1.3vw, 7px) clamp(9px, 2.3vw, 13px)',
              minWidth: '42px',
            }}
          >
            {added ? (
              <>
                <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span className="hidden sm:inline" style={{ fontSize: '10px' }}>{lang === 'bn' ? 'হয়েছে' : 'Added'}</span>
              </>
            ) : (
              <>
                <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                <span className="hidden sm:inline">{t.featured.addToCart}</span>
                <span className="sm:hidden" style={{ fontSize: '11px' }}>+</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  )
}
