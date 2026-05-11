'use client'

import { useState } from 'react'
import { useCart } from '@/lib/context/CartContext'

export default function AddToCartButton({
  product,
  qty = 1,
  className = '',
  style = {},
  label,
  outOfStockLabel,
}) {
  const { addToCart } = useCart()
  const [animated, setAnimated] = useState(false)

  const inStock = product?.inStock !== false

  const handleClick = () => {
    if (!inStock || animated) return
    addToCart(product, qty)
    setAnimated(true)
    setTimeout(() => setAnimated(false), 1000)
  }

  const defaultStyle = {
    backgroundColor: inStock ? '#C4813A' : '#9e8f7a',
    color: '#FAF7F0',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '14px',
    cursor: inStock ? 'pointer' : 'not-allowed',
    transition: 'all 0.2s ease',
    position: 'relative',
    overflow: 'hidden',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    ...style,
  }

  return (
    <button
      onClick={handleClick}
      disabled={!inStock}
      className={className}
      style={defaultStyle}
      onMouseEnter={e => { if (inStock) e.currentTarget.style.backgroundColor = '#b8732e' }}
      onMouseLeave={e => { if (inStock) e.currentTarget.style.backgroundColor = '#C4813A' }}
    >
      {animated ? (
        <>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          +১
        </>
      ) : (
        <>
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          {inStock
            ? (label || 'কার্টে যোগ করুন')
            : (outOfStockLabel || 'স্টক নেই')}
        </>
      )}
    </button>
  )
}
