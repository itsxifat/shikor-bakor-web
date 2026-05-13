'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function AdminLegalPage() {
  const [pages, setPages] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('sb-admin-token')
    fetch('/api/admin/legal', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(data => { setPages(Array.isArray(data) ? data : []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const pageInfo = {
    'terms-and-conditions': {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
        </svg>
      ),
      label: 'Terms & Conditions',
      desc: 'User agreement, delivery, returns, health disclaimers and governing law.',
      path: '/terms-and-conditions',
    },
    'privacy-policy': {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      ),
      label: 'Privacy Policy',
      desc: 'Data collection, usage, sharing, security, cookies and user rights.',
      path: '/privacy-policy',
    },
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#C4813A', borderTopColor: 'transparent' }} />
      </div>
    )
  }

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-white">Legal Pages</h1>
        <p className="text-sm mt-0.5" style={{ color: '#71717a' }}>
          Edit Terms &amp; Conditions and Privacy Policy — both English and Bengali
        </p>
      </div>

      <div className="space-y-3">
        {Object.entries(pageInfo).map(([slug, info]) => {
          const dbPage = pages.find(p => p.slug === slug)
          const lastUpdated = dbPage?.lastUpdated
            ? new Date(dbPage.lastUpdated).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
            : null

          return (
            <div
              key={slug}
              className="flex items-center justify-between gap-4 rounded-2xl p-5"
              style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}
            >
              <div className="flex items-start gap-4 min-w-0">
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(196,129,58,0.12)', color: '#C4813A' }}
                >
                  {info.icon}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-semibold text-white text-sm">{info.label}</h2>
                    {lastUpdated && (
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: '#1c1c1e', color: '#71717a' }}>
                        Updated {lastUpdated}
                      </span>
                    )}
                    {!dbPage && (
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(248,113,113,0.1)', color: '#f87171', border: '1px solid rgba(248,113,113,0.2)' }}>
                        Not seeded
                      </span>
                    )}
                  </div>
                  <p className="text-xs mt-1 leading-relaxed" style={{ color: '#52525b' }}>{info.desc}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <a
                  href={info.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg transition-colors"
                  style={{ color: '#71717a' }}
                  onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#1c1c1e'; e.currentTarget.style.color = '#e4e4e7' }}
                  onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#71717a' }}
                  title="View page"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </a>
                <Link
                  href={`/admin/legal/${slug}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80"
                  style={{ backgroundColor: '#C4813A', color: '#fff' }}
                >
                  Edit
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
