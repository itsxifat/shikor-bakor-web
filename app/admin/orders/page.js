'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'

const STATUS_CFG = {
  pending:    { bg: 'rgba(251,191,36,0.12)',  color: '#d97706', dot: '#fbbf24', label: 'Pending',    labelBn: 'অপেক্ষমাণ' },
  confirmed:  { bg: 'rgba(59,130,246,0.12)',  color: '#3b82f6', dot: '#60a5fa', label: 'Confirmed',  labelBn: 'নিশ্চিত' },
  processing: { bg: 'rgba(139,92,246,0.12)',  color: '#8b5cf6', dot: '#a78bfa', label: 'Processing', labelBn: 'প্রক্রিয়াকরণ' },
  shipped:    { bg: 'rgba(6,182,212,0.12)',   color: '#06b6d4', dot: '#22d3ee', label: 'Shipped',    labelBn: 'পাঠানো' },
  delivered:  { bg: 'rgba(74,222,128,0.12)',  color: '#16a34a', dot: '#4ade80', label: 'Delivered',  labelBn: 'পৌঁছে গেছে' },
  cancelled:  { bg: 'rgba(239,68,68,0.12)',   color: '#dc2626', dot: '#f87171', label: 'Cancelled',  labelBn: 'বাতিল' },
}

const ALL_STATUSES = ['all', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']

function StatusBadge({ status }) {
  const cfg = STATUS_CFG[status] || { bg: '#27272a', color: '#a1a1aa', dot: '#52525b', labelBn: status }
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full"
      style={{ backgroundColor: cfg.bg, color: cfg.color }}
    >
      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: cfg.dot }} />
      {cfg.labelBn}
    </span>
  )
}

export default function AdminOrdersPage() {
  const [orders, setOrders]   = useState([])
  const [loading, setLoading] = useState(true)
  const [status, setStatus]   = useState('all')
  const [page, setPage]       = useState(1)
  const [pages, setPages]     = useState(1)
  const [total, setTotal]     = useState(0)

  const load = useCallback(async () => {
    setLoading(true)
    const token = localStorage.getItem('sb-admin-token')
    const url = `/api/admin/orders?page=${page}&limit=20${status !== 'all' ? `&status=${status}` : ''}`
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } })
    const d = await res.json()
    setOrders(d.orders || [])
    setPages(d.pages || 1)
    setTotal(d.total || 0)
    setLoading(false)
  }, [page, status])

  useEffect(() => { load() }, [load])

  const activeCfg = STATUS_CFG[status]

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">

      {/* ── Header ── */}
      <div className="flex items-center justify-between flex-wrap gap-3 mb-7">
        <div>
          <h1 className="text-xl font-bold text-white">Orders</h1>
          <p className="text-xs mt-1" style={{ color: '#52525b' }}>
            {loading ? 'Loading…' : `${total} total order${total !== 1 ? 's' : ''}`}
            {status !== 'all' && activeCfg && ` · filtering by ${activeCfg.label}`}
          </p>
        </div>
      </div>

      {/* ── Status filters ── */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {ALL_STATUSES.map(s => {
          const cfg = STATUS_CFG[s]
          const active = status === s
          return (
            <button
              key={s}
              onClick={() => { setStatus(s); setPage(1) }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
              style={active
                ? s === 'all'
                  ? { backgroundColor: 'rgba(196,129,58,0.15)', color: '#C4813A', border: '1px solid rgba(196,129,58,0.4)' }
                  : { backgroundColor: cfg.bg, color: cfg.color, border: `1px solid ${cfg.color}40` }
                : { backgroundColor: '#111113', color: '#52525b', border: '1px solid #27272a' }
              }
            >
              {s !== 'all' && cfg && (
                <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: active ? cfg.dot : '#3f3f46' }} />
              )}
              {s === 'all' ? 'All' : cfg?.label || s}
            </button>
          )
        })}
      </div>

      {/* ── Table ── */}
      <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[560px]">
            <thead>
              <tr style={{ borderBottom: '1px solid #1c1c1e' }}>
                {['Order', 'Customer', 'Date', 'Total', 'Status', ''].map(h => (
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
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: '#1c1c1e' }}>
                        <svg className="w-5 h-5" fill="none" stroke="#3f3f46" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
                        </svg>
                      </div>
                      <p className="text-sm" style={{ color: '#52525b' }}>
                        {status === 'all' ? 'No orders yet.' : `No ${STATUS_CFG[status]?.label?.toLowerCase()} orders.`}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : orders.map((order, i) => {
                const cfg = STATUS_CFG[order.status]
                return (
                  <tr
                    key={order.id}
                    className="transition-colors"
                    style={{ borderBottom: i < orders.length - 1 ? '1px solid #18181b' : 'none' }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = '#18181b'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    {/* Left status accent bar */}
                    <td className="pl-5 pr-3 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-1 h-8 rounded-full flex-shrink-0" style={{ backgroundColor: cfg?.dot || '#3f3f46' }} />
                        <span className="font-mono text-xs font-semibold" style={{ color: '#C4813A' }}>
                          {order.orderNumber}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-white text-sm">{order.customer?.name}</p>
                      <p className="text-xs mt-0.5" style={{ color: '#52525b' }}>{order.customer?.phone}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-xs" style={{ color: '#71717a' }}>
                        {new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: '#3f3f46' }}>
                        {new Date(order.createdAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </td>
                    <td className="px-5 py-4 font-bold text-white">৳{order.total}</td>
                    <td className="px-5 py-4"><StatusBadge status={order.status} /></td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold transition-opacity hover:opacity-70"
                        style={{ color: '#C4813A' }}
                      >
                        View
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Pagination ── */}
      {pages > 1 && (
        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all disabled:opacity-30"
            style={{ backgroundColor: '#111113', color: '#a1a1aa', border: '1px solid #27272a' }}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
            Prev
          </button>
          <span className="text-sm font-medium" style={{ color: '#52525b' }}>{page} / {pages}</span>
          <button
            onClick={() => setPage(p => Math.min(pages, p + 1))}
            disabled={page === pages}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all disabled:opacity-30"
            style={{ backgroundColor: '#111113', color: '#a1a1aa', border: '1px solid #27272a' }}
          >
            Next
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
      )}
    </div>
  )
}
