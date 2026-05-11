'use client'

import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const CartContext = createContext(null)

const STORAGE_KEY = 'sb-cart'

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])
  const [mounted, setMounted] = useState(false)

  // Hydrate from localStorage after mount to avoid SSR mismatch
  useEffect(() => {
    setMounted(true)
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) setCartItems(JSON.parse(stored))
    } catch {
      // ignore parse errors
    }
  }, [])

  // Persist whenever cart changes (but only after mount)
  useEffect(() => {
    if (!mounted) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems))
  }, [cartItems, mounted])

  const addToCart = useCallback((product, qty = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.slug === product.slug)
      if (existing) {
        return prev.map(item =>
          item.product.slug === product.slug
            ? { ...item, quantity: item.quantity + qty }
            : item
        )
      }
      return [...prev, { product, quantity: qty }]
    })
  }, [])

  const removeFromCart = useCallback((slug) => {
    setCartItems(prev => prev.filter(item => item.product.slug !== slug))
  }, [])

  const updateQty = useCallback((slug, qty) => {
    if (qty < 1) {
      setCartItems(prev => prev.filter(item => item.product.slug !== slug))
      return
    }
    setCartItems(prev =>
      prev.map(item =>
        item.product.slug === slug ? { ...item, quantity: qty } : item
      )
    )
  }, [])

  const clearCart = useCallback(() => {
    setCartItems([])
  }, [])

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      cartCount,
      cartTotal,
      mounted,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
