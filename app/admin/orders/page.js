'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'

const statusColors = {
  pending:    { bg: 'rgba(251,191,36,0.12)', color: '#d97706', label: 'অপেক্ষমাণ' },
  confirmed:  { bg: 'rgba(59,130,246,0.12)', color: '#2563eb', label: 'নিশ্চিত' },
  processing: { bg: 'rgba(139,92,246,0.12)', color: '#7c3aed', label: 'প্রক্রিয়াকরণ' },
  shipped:    { bg: 'rgba(6,182,212,0.12)',  color: '#0891b2', label: 'পাঠানো' },
  delivered:  { bg: 'rgba(74,222,128,0.12)', color: '#16a34a', label: 'পৌঁছে গেছে' },
  cancelled:  { bg: 'rgba(239,68,68,0.12)',  color: '#dc2626', label: 'বাতিল' },
}

function StatusBadge({ status }) {
  const cfg = statusColors[status] || { bg: '#27272a', color: '#a1a1aa', label: status }
  return <span style={{ padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600', backgroundColor: cfg.bg, color: cfg.color }}>{cfg.label}</span>
}

const ALL_STATUSES = ['all', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState('all')
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(1)
  const [total, setTotal] = useState(0)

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

  return (
    <div className="p-4 md:p-8">
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-white">অর্ডার</h1>
          <p className="text-sm mt-0.5" style={{ color: '#71717a' }}>মোট {total} টি অর্ডার</p>
        </div>
      </div>

      {/* Status filter */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {ALL_STATUSES.map(s => (
          <button
            key={s}
            onClick={() => { setStatus(s); setPage(1) }}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
            style={status === s
              ? { backgroundColor: 'rgba(196,129,58,0.15)', color: '#C4813A', border: '1px solid #C4813A' }
              : { backgroundColor: '#1c1c1e', color: '#71717a', border: '1px solid #27272a' }
            }
          >
            {s === 'all' ? 'সব' : (statusColors[s]?.label || s)}
          </button>
        ))}
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #27272a' }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: '#111113', borderBottom: '1px solid #27272a' }}>
              {['অর্ডার নম্বর', 'গ্রাহক', 'তারিখ', 'মোট', 'স্ট্যাটাস', ''].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: '#52525b' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} className="px-4 py-12 text-center" style={{ color: '#52525b' }}>লোড হচ্ছে...</td></tr>
            ) : orders.length === 0 ? (
              <tr><td colSpan={6} className="px-4 py-12 text-center" style={{ color: '#52525b' }}>কোনো অর্ডার নেই।</td></tr>
            ) : orders.map((order, i) => (
              <tr key={order.id} style={{ backgroundColor: i % 2 === 0 ? '#111113' : '#0d0d0f', borderBottom: '1px solid #27272a' }}>
                <td className="px-4 py-3 font-mono text-xs" style={{ color: '#C4813A' }}>{order.orderNumber}</td>
                <td className="px-4 py-3" style={{ color: '#e4e4e7' }}>
                  <p className="font-medium" style={{ margin: 0 }}>{order.customer?.name}</p>
                  <p className="text-xs" style={{ margin: 0, color: '#71717a' }}>{order.customer?.phone}</p>
                </td>
                <td className="px-4 py-3 text-xs" style={{ color: '#71717a' }}>
                  {new Date(order.createdAt).toLocaleDateString('en-GB')}
                </td>
                <td className="px-4 py-3 font-semibold" style={{ color: '#e4e4e7' }}>৳{order.total}</td>
                <td className="px-4 py-3"><StatusBadge status={order.status} /></td>
                <td className="px-4 py-3">
                  <Link href={`/admin/orders/${order.id}`} className="text-xs font-semibold hover:underline" style={{ color: '#C4813A' }}>দেখুন</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1.5 rounded-lg text-sm disabled:opacity-40" style={{ backgroundColor: '#1c1c1e', color: '#e4e4e7', border: '1px solid #27272a' }}>
            পূর্ববর্তী
          </button>
          <span className="text-sm" style={{ color: '#71717a' }}>{page} / {pages}</span>
          <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} className="px-3 py-1.5 rounded-lg text-sm disabled:opacity-40" style={{ backgroundColor: '#1c1c1e', color: '#e4e4e7', border: '1px solid #27272a' }}>
            পরবর্তী
          </button>
        </div>
      )}
    </div>
  )
}
