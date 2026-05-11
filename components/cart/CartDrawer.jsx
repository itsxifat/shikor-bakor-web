'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '@/lib/context/CartContext'
import { useLanguage } from '@/lib/context/LanguageContext'

export default function CartDrawer({ isOpen, onClose }) {
  const { cartItems, removeFromCart, updateQty, cartTotal, cartCount } = useCart()
  const { t, lang } = useLanguage()

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    if (isOpen) window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            style={{
              position: 'fixed', inset: 0, zIndex: 60,
              backgroundColor: 'rgba(44,35,22,0.5)',
              backdropFilter: 'blur(2px)',
            }}
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            style={{
              position: 'fixed', top: 0, right: 0, bottom: 0, zIndex: 70,
              width: '100%', maxWidth: '400px',
              backgroundColor: '#FAF7F0',
              display: 'flex', flexDirection: 'column',
              boxShadow: '-8px 0 32px rgba(44,35,22,0.15)',
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px', borderBottom: '1px solid rgba(44,35,22,0.1)' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '700', color: '#2D5016' }}>
                  {t?.cart?.title || 'কার্ট'}
                </h2>
                {cartCount > 0 && (
                  <p style={{ margin: '2px 0 0', fontSize: '13px', color: '#9e8f7a' }}>
                    {cartCount} {t?.cart?.itemsCount || 'টি পণ্য'}
                  </p>
                )}
              </div>
              <button
                onClick={onClose}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', color: '#9e8f7a', borderRadius: '8px', transition: 'background 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(44,35,22,0.08)'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                aria-label="Close cart"
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {/* Items */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
              {cartItems.length === 0 ? (
                <div style={{ textAlign: 'center', paddingTop: '64px' }}>
                  <svg width="64" height="64" fill="none" stroke="#C4813A" strokeWidth="1.5" viewBox="0 0 24 24" style={{ margin: '0 auto 16px', opacity: 0.4, display: 'block' }}>
                    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                  </svg>
                  <p style={{ color: '#2D5016', fontWeight: '600', fontSize: '16px', margin: '0 0 8px' }}>
                    {t?.cart?.empty || 'কার্ট খালি'}
                  </p>
                  <p style={{ color: '#9e8f7a', fontSize: '14px', margin: 0 }}>
                    {t?.cart?.emptySubtitle || 'পণ্য যোগ করুন'}
                  </p>
                  <button
                    onClick={onClose}
                    style={{ marginTop: '20px', padding: '10px 20px', backgroundColor: '#2D5016', color: '#FAF7F0', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', fontSize: '14px' }}
                  >
                    {t?.cart?.continueShopping || 'কেনাকাটা চালিয়ে যান'}
                  </button>
                </div>
              ) : (
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {cartItems.map((item) => {
                    const { product, quantity } = item
                    const nameText = lang === 'bn' ? (product.name?.bn || product.name?.en || product.name) : (product.name?.en || product.name?.bn || product.name)
                    return (
                      <li key={product.slug} style={{ backgroundColor: '#fff', borderRadius: '12px', padding: '12px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                        {product.image && (
                          <div style={{ width: '64px', height: '64px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0, backgroundColor: '#f7f3ed' }}>
                            <img src={product.image} alt={nameText} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          </div>
                        )}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p style={{ margin: '0 0 4px', fontSize: '14px', fontWeight: '600', color: '#2C2316', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {nameText}
                          </p>
                          <p style={{ margin: '0 0 8px', fontSize: '14px', color: '#C4813A', fontWeight: '600' }}>
                            ৳{product.price}
                          </p>
                          {/* Qty controls */}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <button
                              onClick={() => updateQty(product.slug, quantity - 1)}
                              style={{ width: '28px', height: '28px', borderRadius: '6px', border: '1.5px solid rgba(44,35,22,0.15)', backgroundColor: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2C2316' }}
                            >
                              <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                            </button>
                            <span style={{ fontSize: '14px', fontWeight: '600', color: '#2C2316', minWidth: '20px', textAlign: 'center' }}>{quantity}</span>
                            <button
                              onClick={() => updateQty(product.slug, quantity + 1)}
                              style={{ width: '28px', height: '28px', borderRadius: '6px', border: '1.5px solid rgba(44,35,22,0.15)', backgroundColor: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2C2316' }}
                            >
                              <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                            </button>
                          </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                          <p style={{ margin: 0, fontSize: '14px', fontWeight: '700', color: '#2D5016' }}>
                            ৳{product.price * quantity}
                          </p>
                          <button
                            onClick={() => removeFromCart(product.slug)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#f87171', padding: '4px' }}
                            aria-label="Remove"
                          >
                            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>
                            </svg>
                          </button>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div style={{ padding: '16px 24px 24px', borderTop: '1px solid rgba(44,35,22,0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <span style={{ fontSize: '14px', color: '#9e8f7a' }}>{t?.cart?.total || 'মোট'}</span>
                  <span style={{ fontSize: '20px', fontWeight: '700', color: '#C4813A' }}>৳{cartTotal}</span>
                </div>
                <Link
                  href="/checkout"
                  onClick={onClose}
                  style={{
                    display: 'block', width: '100%', textAlign: 'center',
                    padding: '14px', backgroundColor: '#2D5016',
                    color: '#FAF7F0', borderRadius: '10px',
                    fontWeight: '600', fontSize: '15px', textDecoration: 'none',
                    marginBottom: '8px', transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  {t?.cart?.checkout || 'চেকআউট'}
                </Link>
                <button
                  onClick={onClose}
                  style={{
                    display: 'block', width: '100%', textAlign: 'center',
                    padding: '12px', backgroundColor: 'transparent',
                    color: '#9e8f7a', border: 'none',
                    fontWeight: '500', fontSize: '14px', cursor: 'pointer',
                  }}
                >
                  {t?.cart?.continueShopping || 'কেনাকাটা চালিয়ে যান'}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
