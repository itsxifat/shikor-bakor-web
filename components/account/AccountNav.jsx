'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'

const navItems = [
  {
    href: '/account',
    label: 'প্রোফাইল',
    exact: true,
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
  },
  {
    href: '/account/orders',
    label: 'অর্ডার ইতিহাস',
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
        <line x1="3" y1="6" x2="21" y2="6"/>
        <path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
    ),
  },
  {
    href: '/account/addresses',
    label: 'ঠিকানা',
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
  },
]

export default function AccountNav() {
  const pathname = usePathname()

  return (
    <>
      {/* Mobile: horizontal scrollable tab strip */}
      <nav className="md:hidden flex overflow-x-auto gap-1 p-2 scrollbar-none" style={{ scrollbarWidth: 'none' }}>
        {navItems.map(item => {
          const active = item.exact ? pathname === item.href : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap flex-shrink-0 transition-colors duration-150"
              style={{
                color: active ? '#2D5016' : '#6b5c48',
                fontWeight: active ? '600' : '500',
                backgroundColor: active ? 'rgba(45,80,22,0.09)' : 'transparent',
                textDecoration: 'none',
              }}
            >
              <span style={{ color: active ? '#2D5016' : '#9e8f7a' }}>{item.icon}</span>
              {item.label}
            </Link>
          )
        })}
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap flex-shrink-0 transition-colors duration-150 ml-auto"
          style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          লগআউট
        </button>
      </nav>

      {/* Desktop: vertical list */}
      <nav className="hidden md:block p-2">
        {navItems.map(item => {
          const active = item.exact ? pathname === item.href : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm mb-0.5 transition-colors duration-150"
              style={{
                color: active ? '#2D5016' : '#6b5c48',
                fontWeight: active ? '600' : '500',
                backgroundColor: active ? 'rgba(45,80,22,0.09)' : 'transparent',
                textDecoration: 'none',
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.backgroundColor = 'rgba(44,35,22,0.04)' }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.backgroundColor = 'transparent' }}
            >
              <span style={{ color: active ? '#2D5016' : '#9e8f7a', flexShrink: 0 }}>{item.icon}</span>
              <span className="flex-1">{item.label}</span>
              {active && <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: '#C4813A' }} />}
            </Link>
          )
        })}

        <div className="mt-2 pt-2" style={{ borderTop: '1px solid rgba(44,35,22,0.08)' }}>
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="flex items-center gap-2.5 w-full px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 text-left"
            style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(220,38,38,0.06)'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            লগআউট
          </button>
        </div>
      </nav>
    </>
  )
}
