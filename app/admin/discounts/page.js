'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

function UsageBar({ used, max }) {
  if (!max || max <= 0) return null
  const pct = Math.min(100, Math.round((used / max) * 100))
  const color = pct >= 90 ? '#f87171' : pct >= 60 ? '#fbbf24' : '#4ade80'
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-semibold" style={{ color }}>{used}/{max}</span>
        <span className="text-xs" style={{ color: '#3f3f46' }}>{pct}%</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: '#27272a' }}>
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
    </div>
  )
}

export default function AdminDiscountsPage() {
  const [discounts, setDiscounts] = useState([])
  const [loading, setLoading]     = useState(true)
  const [tab, setTab]             = useState('coupon')
  const [msg, setMsg]             = useState(null)

  const flash = (type, text) => { setMsg({ type, text }); setTimeout(() => setMsg(null), 4000) }

  const load = async () => {
    setLoading(true)
    const token = localStorage.getItem('sb-admin-token')
    const res = await fetch('/api/admin/discounts', { headers: { Authorization: `Bearer ${token}` } })
    const d = await res.json()
    setDiscounts(Array.isArray(d) ? d : [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const handleToggleActive = async (discount) => {
    const token = localStorage.getItem('sb-admin-token')
    const res = await fetch(`/api/admin/discounts/${discount.id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ active: !discount.active }),
    })
    if (res.ok) {
      setDiscounts(prev => prev.map(d => d.id === discount.id ? { ...d, active: !d.active } : d))
      flash('success', 'Discount updated.')
    }
  }

  const filtered = discounts.filter(d => d.type === tab)
  const couponCount = discounts.filter(d => d.type === 'coupon').length
  const autoCount   = discounts.filter(d => d.type === 'auto').length

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">

      {/* ── Header ── */}
      <div className="flex items-center justify-between flex-wrap gap-3 mb-7">
        <div>
          <h1 className="text-xl font-bold text-white">Discounts</h1>
          <p className="text-xs mt-1" style={{ color: '#52525b' }}>
            {discounts.length} total · {discounts.filter(d => d.active).length} active
          </p>
        </div>
        <Link
          href="/admin/discounts/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-80"
          style={{ backgroundColor: '#C4813A' }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          New Discount
        </Link>
      </div>

      {msg && (
        <div className="mb-5 rounded-xl px-4 py-3 text-sm flex items-center gap-2" style={{ backgroundColor: msg.type === 'success' ? 'rgba(74,222,128,0.08)' : 'rgba(239,68,68,0.08)', border: `1px solid ${msg.type === 'success' ? 'rgba(74,222,128,0.25)' : 'rgba(239,68,68,0.25)'}`, color: msg.type === 'success' ? '#4ade80' : '#f87171' }}>
          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: msg.type === 'success' ? '#4ade80' : '#f87171' }} />
          {msg.text}
        </div>
      )}

      {/* ── Tabs ── */}
      <div className="flex gap-1.5 mb-6 p-1 rounded-xl w-fit" style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}>
        {[
          { key: 'coupon', label: 'Coupon Codes', count: couponCount,
            icon: <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>, },
          { key: 'auto', label: 'Auto Discounts', count: autoCount,
            icon: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>, },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
            style={tab === t.key
              ? { backgroundColor: '#C4813A', color: '#fff' }
              : { backgroundColor: 'transparent', color: '#52525b' }
            }
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">{t.icon}</svg>
            {t.label}
            <span
              className="text-xs px-1.5 py-0.5 rounded-md font-bold"
              style={tab === t.key
                ? { backgroundColor: 'rgba(255,255,255,0.2)', color: '#fff' }
                : { backgroundColor: '#1c1c1e', color: '#52525b' }
              }
            >
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {/* ── Table ── */}
      <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[600px]">
            <thead>
              <tr style={{ borderBottom: '1px solid #1c1c1e' }}>
                {[tab === 'coupon' ? 'Code' : 'Name', 'Discount', 'Usage', 'Validity', 'Status', ''].map(h => (
                  <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#3f3f46' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center">
                    <div className="flex justify-center">
                      <div className="w-5 h-5 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#C4813A', borderTopColor: 'transparent' }} />
                    </div>
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: '#1c1c1e' }}>
                        <svg className="w-5 h-5" fill="none" stroke="#3f3f46" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
                        </svg>
                      </div>
                      <p className="text-sm" style={{ color: '#52525b' }}>No {tab === 'coupon' ? 'coupon codes' : 'auto discounts'} yet.</p>
                      <Link href="/admin/discounts/new" className="text-xs font-semibold" style={{ color: '#C4813A' }}>
                        Create one →
                      </Link>
                    </div>
                  </td>
                </tr>
              ) : filtered.map((d, i) => (
                <tr
                  key={d.id}
                  className="transition-colors"
                  style={{ borderBottom: i < filtered.length - 1 ? '1px solid #18181b' : 'none' }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#18181b'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: d.active ? 'rgba(196,129,58,0.12)' : '#1c1c1e' }}>
                        <svg className="w-4 h-4" fill="none" stroke={d.active ? '#C4813A' : '#52525b'} strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
                          <line x1="7" y1="7" x2="7.01" y2="7"/>
                        </svg>
                      </div>
                      <span className="font-mono font-bold text-white">{d.code || d.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className="inline-flex items-center gap-1 text-sm font-bold px-2.5 py-1 rounded-lg"
                      style={{ backgroundColor: 'rgba(196,129,58,0.1)', color: '#C4813A' }}
                    >
                      {d.discountType === 'percentage' ? `${d.value}%` : `৳${d.value}`}
                    </span>
                    {d.maxDiscount > 0 && (
                      <p className="text-xs mt-1" style={{ color: '#52525b' }}>max ৳{d.maxDiscount}</p>
                    )}
                  </td>
                  <td className="px-5 py-4 min-w-[120px]">
                    {d.maxUses > 0
                      ? <UsageBar used={d.usedCount || 0} max={d.maxUses} />
                      : <span className="text-sm font-semibold text-white">{d.usedCount || 0}
                          <span className="text-xs font-normal ml-1" style={{ color: '#52525b' }}>times used</span>
                        </span>
                    }
                  </td>
                  <td className="px-5 py-4">
                    {d.validUntil
                      ? <p className="text-xs" style={{ color: new Date(d.validUntil) < new Date() ? '#f87171' : '#71717a' }}>
                          {new Date(d.validUntil) < new Date() ? 'Expired' : 'Until'}{' '}
                          {new Date(d.validUntil).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </p>
                      : <span className="text-xs" style={{ color: '#4ade80' }}>No expiry</span>
                    }
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => handleToggleActive(d)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-xl transition-opacity hover:opacity-80"
                      style={d.active
                        ? { backgroundColor: 'rgba(74,222,128,0.1)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.2)' }
                        : { backgroundColor: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }
                      }
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: d.active ? '#4ade80' : '#f87171' }} />
                      {d.active ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/admin/discounts/${d.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold transition-opacity hover:opacity-70"
                      style={{ color: '#C4813A' }}
                    >
                      Edit
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
