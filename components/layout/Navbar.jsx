'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useSession, signOut } from 'next-auth/react'
import { useLanguage } from '@/lib/context/LanguageContext'
import { useCart } from '@/lib/context/CartContext'
import CartDrawer from '@/components/cart/CartDrawer'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { t, lang, toggle } = useLanguage()
  const { cartCount, mounted: cartMounted } = useCart()
  const { data: session } = useSession()
  const pathname = usePathname()
  const rafRef = useRef(null)
  const userMenuRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) return
      rafRef.current = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 40)
        rafRef.current = null
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  useEffect(() => { setMobileOpen(false) }, [pathname])

  // Close user menu on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  if (pathname.startsWith('/admin')) return null

  // Pages with dark hero backgrounds can have a transparent navbar at top;
  // all other pages (light bg) should always show the solid navbar.
  const alwaysSolid = !(pathname === '/' || /^\/products\/[^/]+$/.test(pathname))
  const solidNav = scrolled || alwaysSolid

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/products', label: t.nav.products },
    { href: '/about', label: t.nav.about },
    { href: '/contact', label: t.nav.contact },
  ]

  const isActive = (href) => href === '/' ? pathname === '/' : pathname.startsWith(href)

  const iconColor = solidNav ? '#2C2316' : '#FAF7F0'

  const UserAvatar = () => {
    if (!session?.user) return null
    const initial = session.user.name?.[0]?.toUpperCase() || 'U'
    if (session.user.image) {
      return (
        <img
          src={session.user.image}
          alt={session.user.name}
          style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }}
        />
      )
    }
    return (
      <div style={{
        width: '32px', height: '32px', borderRadius: '50%',
        backgroundColor: '#C4813A', color: '#FAF7F0',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '13px', fontWeight: '700',
      }}>
        {initial}
      </div>
    )
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          backgroundColor: solidNav ? 'rgba(250,247,240,0.96)' : 'transparent',
          backdropFilter: solidNav ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: solidNav ? 'blur(12px)' : 'none',
          boxShadow: solidNav ? '0 1px 0 rgba(44,35,22,0.08)' : 'none',
          transition: 'background-color 0.4s ease, box-shadow 0.4s ease, backdrop-filter 0.4s ease',
          willChange: 'background-color, box-shadow',
        }}
      >
        <nav className="container-custom flex items-center justify-between h-16 md:h-20">
          {/* Brand */}
          <Link href="/" className="flex-shrink-0 group">
            <Image
              src="/typo.png"
              alt="শিকড় বাকড়"
              width={120}
              height={40}
              className="h-8 md:h-9 w-auto transition-opacity duration-300 group-hover:opacity-80"
              style={{
                filter: solidNav ? 'none' : 'brightness(0) invert(1)',
                transition: 'filter 0.4s ease',
              }}
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium rounded-full"
                style={{
                  color: isActive(link.href)
                    ? solidNav ? '#2D5016' : '#FAF7F0'
                    : solidNav ? 'rgba(44,35,22,0.6)' : 'rgba(250,247,240,0.75)',
                  transition: 'color 0.3s ease',
                }}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-0.5 left-4 right-4 h-0.5 rounded-full"
                    style={{ backgroundColor: solidNav ? '#C4813A' : '#FAF7F0' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Right */}
          <div className="flex items-center gap-2">
            {/* Lang toggle */}
            <button
              onClick={toggle}
              className="text-xs font-semibold px-3 py-1.5 rounded-full transition-all duration-300"
              style={{
                border: solidNav ? '1.5px solid #2D5016' : '1.5px solid rgba(250,247,240,0.5)',
                color: solidNav ? '#2D5016' : '#FAF7F0',
              }}
              aria-label={`Switch to ${lang === 'bn' ? 'English' : 'Bengali'}`}
            >
              {t.nav.langToggle}
            </button>

            {/* Cart button */}
            <button
              onClick={() => setCartOpen(true)}
              aria-label="Open cart"
              style={{ position: 'relative', padding: '8px', background: 'none', border: 'none', cursor: 'pointer', color: iconColor, transition: 'color 0.4s ease' }}
            >
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              {cartMounted && cartCount > 0 && (
                <span style={{
                  position: 'absolute', top: '2px', right: '2px',
                  backgroundColor: '#C4813A', color: '#FAF7F0',
                  fontSize: '10px', fontWeight: '700',
                  width: '16px', height: '16px', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  lineHeight: 1,
                }}>
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </button>

            {/* User menu */}
            <div ref={userMenuRef} style={{ position: 'relative' }}>
              {session?.user ? (
                <>
                  <button
                    onClick={() => setUserMenuOpen(v => !v)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', borderRadius: '50%' }}
                    aria-label="User menu"
                  >
                    <UserAvatar />
                  </button>

                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        style={{
                          position: 'absolute', top: '44px', right: 0,
                          backgroundColor: '#FAF7F0',
                          border: '1.5px solid rgba(44,35,22,0.12)',
                          borderRadius: '12px',
                          boxShadow: '0 8px 32px rgba(44,35,22,0.12)',
                          minWidth: '180px',
                          overflow: 'hidden',
                          zIndex: 100,
                        }}
                      >
                        <div style={{ padding: '12px 16px', borderBottom: '1px solid rgba(44,35,22,0.08)' }}>
                          <p style={{ margin: 0, fontSize: '13px', fontWeight: '600', color: '#2C2316' }}>{session.user.name}</p>
                          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#9e8f7a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{session.user.email}</p>
                        </div>
                        {[
                          { href: '/account', label: t?.account?.profile || 'প্রোফাইল' },
                          { href: '/account/orders', label: t?.account?.orders || 'অর্ডার' },
                        ].map(item => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setUserMenuOpen(false)}
                            style={{ display: 'block', padding: '10px 16px', fontSize: '14px', color: '#2C2316', textDecoration: 'none', transition: 'background 0.15s' }}
                            onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(44,35,22,0.05)'}
                            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                          >
                            {item.label}
                          </Link>
                        ))}
                        <button
                          onClick={() => { setUserMenuOpen(false); signOut({ callbackUrl: '/' }) }}
                          style={{ display: 'block', width: '100%', textAlign: 'left', padding: '10px 16px', fontSize: '14px', color: '#f87171', background: 'none', border: 'none', cursor: 'pointer', transition: 'background 0.15s', borderTop: '1px solid rgba(44,35,22,0.08)' }}
                          onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(248,113,113,0.06)'}
                          onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                          {t?.auth?.logout || 'লগআউট'}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <div className="hidden md:flex items-center gap-2">
                  <Link
                    href="/login"
                    style={{
                      fontSize: '13px', fontWeight: '600', color: solidNav ? '#2D5016' : '#FAF7F0',
                      textDecoration: 'none', padding: '6px 12px', transition: 'color 0.3s ease',
                    }}
                  >
                    {t?.auth?.login || 'লগইন'}
                  </Link>
                  <Link
                    href="/signup"
                    style={{
                      fontSize: '13px', fontWeight: '600',
                      backgroundColor: '#C4813A', color: '#FAF7F0',
                      textDecoration: 'none', padding: '6px 14px', borderRadius: '20px',
                    }}
                  >
                    {t?.auth?.signup || 'সাইন আপ'}
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex flex-col justify-center gap-1.5 w-8 h-8"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="block h-0.5 rounded-full origin-center"
                  style={{
                    backgroundColor: solidNav ? '#2C2316' : '#FAF7F0',
                    width: i === 1 ? '14px' : '20px',
                    transition: 'transform 0.3s ease, opacity 0.3s ease, background-color 0.4s ease',
                    transform: mobileOpen
                      ? i === 0 ? 'translateY(8px) rotate(45deg)'
                      : i === 1 ? 'scaleX(0)'
                      : 'translateY(-8px) rotate(-45deg)'
                      : 'none',
                    opacity: mobileOpen && i === 1 ? 0 : 1,
                  }}
                />
              ))}
            </button>
          </div>
        </nav>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden"
              style={{ backgroundColor: 'rgba(250,247,240,0.98)', backdropFilter: 'blur(12px)', boxShadow: '0 4px 24px rgba(44,35,22,0.1)' }}
            >
              <div className="container-custom py-5 flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className="block px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200"
                      style={{
                        backgroundColor: isActive(link.href) ? '#2D5016' : 'transparent',
                        color: isActive(link.href) ? '#FAF7F0' : 'rgba(44,35,22,0.75)',
                      }}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <div style={{ borderTop: '1px solid rgba(44,35,22,0.1)', paddingTop: '12px', marginTop: '4px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {session?.user ? (
                    <>
                      <Link href="/account" className="block px-4 py-3 rounded-xl text-sm font-medium" style={{ color: 'rgba(44,35,22,0.75)' }}>{t?.account?.profile || 'প্রোফাইল'}</Link>
                      <Link href="/account/orders" className="block px-4 py-3 rounded-xl text-sm font-medium" style={{ color: 'rgba(44,35,22,0.75)' }}>{t?.account?.orders || 'অর্ডার'}</Link>
                      <button onClick={() => signOut({ callbackUrl: '/' })} className="block w-full text-left px-4 py-3 rounded-xl text-sm font-medium" style={{ color: '#f87171', background: 'none', border: 'none', cursor: 'pointer' }}>{t?.auth?.logout || 'লগআউট'}</button>
                    </>
                  ) : (
                    <>
                      <Link href="/login" className="block px-4 py-3 rounded-xl text-sm font-medium text-center" style={{ backgroundColor: 'transparent', color: '#2D5016', border: '1.5px solid #2D5016' }}>{t?.auth?.login || 'লগইন'}</Link>
                      <Link href="/signup" className="block px-4 py-3 rounded-xl text-sm font-semibold text-center" style={{ backgroundColor: '#C4813A', color: '#FAF7F0' }}>{t?.auth?.signup || 'সাইন আপ'}</Link>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
