'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'

const STATUSES = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']

const STATUS_CFG = {
  pending:    { color: '#d97706', bg: 'rgba(251,191,36,0.12)', dot: '#fbbf24', label: 'Pending' },
  confirmed:  { color: '#3b82f6', bg: 'rgba(59,130,246,0.12)', dot: '#60a5fa', label: 'Confirmed' },
  processing: { color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)', dot: '#a78bfa', label: 'Processing' },
  shipped:    { color: '#06b6d4', bg: 'rgba(6,182,212,0.12)',  dot: '#22d3ee', label: 'Shipped' },
  delivered:  { color: '#16a34a', bg: 'rgba(74,222,128,0.12)', dot: '#4ade80', label: 'Delivered' },
  cancelled:  { color: '#dc2626', bg: 'rgba(239,68,68,0.12)',  dot: '#f87171', label: 'Cancelled' },
}

function StatusBadge({ status }) {
  const cfg = STATUS_CFG[status] || { bg: '#27272a', color: '#a1a1aa', dot: '#52525b', label: status }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full" style={{ backgroundColor: cfg.bg, color: cfg.color }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cfg.dot }} />
      {cfg.label}
    </span>
  )
}

const inputStyle = { backgroundColor: '#1c1c1e', border: '1.5px solid #3f3f46', color: '#e4e4e7', padding: '10px 12px', borderRadius: '10px', fontSize: '14px', outline: 'none', width: '100%', boxSizing: 'border-box' }

function Spinner() {
  return <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
}

function Card({ title, icon, accent = '#C4813A', children }) {
  return (
    <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}>
      <div className="flex items-center gap-2.5 px-5 py-4" style={{ borderBottom: '1px solid #1c1c1e' }}>
        <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${accent}18` }}>
          <svg className="w-3.5 h-3.5" fill="none" stroke={accent} strokeWidth="2" viewBox="0 0 24 24">{icon}</svg>
        </div>
        <h2 className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#71717a' }}>{title}</h2>
      </div>
      <div className="p-5">{children}</div>
    </div>
  )
}

function FraudWidget({ phone, token }) {
  const [fraud, setFraud]   = useState(null)
  const [loading, setLoading] = useState(false)
  const [checked, setChecked] = useState(false)

  const runCheck = async () => {
    if (!phone) return
    setLoading(true)
    try {
      const res = await fetch(`/api/admin/fraud/check?phone=${encodeURIComponent(phone)}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const d = await res.json()
      setFraud(d)
    } catch {}
    setLoading(false)
    setChecked(true)
  }

  const agg = fraud?.aggregate
  const hasFrauds = (agg?.frauds?.length || 0) > 0
  const riskLevel = !checked ? null : hasFrauds ? 'high' : agg?.total_cancelled > 2 ? 'medium' : 'low'
  const riskCfg = {
    high:   { color: '#f87171', bg: 'rgba(239,68,68,0.1)',   border: 'rgba(239,68,68,0.25)',   label: 'High Risk' },
    medium: { color: '#fbbf24', bg: 'rgba(251,191,36,0.1)',  border: 'rgba(251,191,36,0.25)',  label: 'Caution' },
    low:    { color: '#4ade80', bg: 'rgba(74,222,128,0.1)',  border: 'rgba(74,222,128,0.25)',  label: 'Low Risk' },
  }

  return (
    <Card title="Fraud Check" icon={<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>} accent="#8b5cf6">
      {!phone ? (
        <p className="text-xs" style={{ color: '#52525b' }}>No phone number on this order.</p>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-mono" style={{ color: '#a1a1aa' }}>{phone}</p>
              {checked && riskLevel && (
                <span className="inline-flex items-center gap-1 text-xs font-bold mt-1 px-2 py-0.5 rounded-full" style={{ backgroundColor: riskCfg[riskLevel].bg, color: riskCfg[riskLevel].color, border: `1px solid ${riskCfg[riskLevel].border}` }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: riskCfg[riskLevel].color }} />
                  {riskCfg[riskLevel].label}
                </span>
              )}
            </div>
            <button onClick={runCheck} disabled={loading} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-opacity hover:opacity-80 disabled:opacity-50" style={{ backgroundColor: 'rgba(139,92,246,0.12)', color: '#a78bfa', border: '1px solid rgba(139,92,246,0.25)' }}>
              {loading ? <svg className="w-3 h-3 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> : <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>}
              {loading ? 'Checking…' : checked ? 'Re-check' : 'Check Now'}
            </button>
          </div>

          {fraud?.error && !fraud.results?.length && (
            <p className="text-xs" style={{ color: '#f87171' }}>{fraud.error}</p>
          )}

          {checked && agg && (
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Delivered', value: agg.total_delivered, color: '#4ade80' },
                { label: 'Cancelled', value: agg.total_cancelled, color: '#fbbf24' },
                { label: 'Frauds',    value: agg.frauds?.length || 0, color: hasFrauds ? '#f87171' : '#52525b' },
              ].map(stat => (
                <div key={stat.label} className="text-center p-2 rounded-lg" style={{ backgroundColor: '#1c1c1e' }}>
                  <p className="text-lg font-bold" style={{ color: stat.color }}>{stat.value}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#52525b' }}>{stat.label}</p>
                </div>
              ))}
            </div>
          )}

          {checked && agg?.frauds?.length > 0 && (
            <div className="space-y-1.5 mt-1">
              <p className="text-xs font-semibold" style={{ color: '#f87171' }}>Fraud Reports</p>
              {agg.frauds.map((f, i) => (
                <div key={i} className="p-2.5 rounded-lg text-xs space-y-0.5" style={{ backgroundColor: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)' }}>
                  {f.order_id && <p style={{ color: '#a1a1aa' }}>Order: <span className="font-mono text-white">{f.order_id}</span></p>}
                  {f.reason && <p style={{ color: '#f87171' }}>{f.reason}</p>}
                  {f.note && <p style={{ color: '#71717a' }}>{f.note}</p>}
                </div>
              ))}
            </div>
          )}

          {checked && fraud?.results?.length > 0 && (
            <div className="pt-1 space-y-1">
              {fraud.results.map((r, i) => (
                <div key={i} className="flex justify-between items-center text-xs" style={{ color: '#3f3f46' }}>
                  <span>{r.label || r.provider}</span>
                  {r.error ? <span style={{ color: '#f87171' }}>Error</span> : <span style={{ color: '#27272a' }}>✓</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </Card>
  )
}

export default function AdminOrderDetailPage() {
  const { id } = useParams()
  const [order, setOrder]       = useState(null)
  const [loading, setLoading]   = useState(true)
  const [newStatus, setNewStatus] = useState('')
  const [notes, setNotes]       = useState('')
  const [saving, setSaving]     = useState(false)
  const [shipping, setShipping] = useState(false)
  const [msg, setMsg]           = useState(null)
  const [token, setToken]       = useState('')

  const flash = (type, text) => { setMsg({ type, text }); setTimeout(() => setMsg(null), 5000) }

  useEffect(() => {
    const t = localStorage.getItem('sb-admin-token') || ''
    setToken(t)
    fetch(`/api/admin/orders/${id}`, { headers: { Authorization: `Bearer ${t}` } })
      .then(r => r.json())
      .then(d => { setOrder(d); setNewStatus(d.status); setNotes(d.notes || ''); setLoading(false) })
  }, [id])

  const handleSave = async () => {
    setSaving(true)
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status: newStatus, notes }),
    })
    const d = await res.json()
    setSaving(false)
    if (res.ok) { setOrder(d); flash('success', 'Order updated.') }
    else flash('error', d.error || 'Something went wrong.')
  }

  const handleShip = async () => {
    if (!confirm('Create a Steadfast shipment for this order?')) return
    setShipping(true)
    const res = await fetch(`/api/admin/orders/${id}/ship`, {
      method: 'POST', headers: { Authorization: `Bearer ${token}` },
    })
    const d = await res.json()
    setShipping(false)
    if (res.ok) { setOrder(d.order); flash('success', `Shipment created! Tracking: ${d.trackingCode}`) }
    else flash('error', d.error || 'Could not create shipment.')
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#C4813A', borderTopColor: 'transparent' }} />
      </div>
    )
  }

  if (!order || order.error) {
    return (
      <div className="p-8 flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: 'rgba(239,68,68,0.1)' }}>
          <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        </div>
        <p className="text-sm" style={{ color: '#f87171' }}>{order?.error || 'Order not found.'}</p>
        <Link href="/admin/orders" className="text-xs font-semibold" style={{ color: '#C4813A' }}>← Back to orders</Link>
      </div>
    )
  }

  const cfg = STATUS_CFG[order.status]

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto">

      {/* ── Breadcrumb + title ── */}
      <div className="flex items-center gap-2 mb-7 flex-wrap">
        <Link
          href="/admin/orders"
          className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
          style={{ color: '#52525b' }}
          onMouseEnter={e => e.currentTarget.style.color = '#a1a1aa'}
          onMouseLeave={e => e.currentTarget.style.color = '#52525b'}
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
          Orders
        </Link>
        <svg className="w-3 h-3" fill="none" stroke="#27272a" strokeWidth="2" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
        <h1 className="text-base font-bold text-white font-mono">{order.orderNumber}</h1>
        <StatusBadge status={order.status} />
      </div>

      {msg && (
        <div className="mb-5 rounded-xl px-4 py-3 text-sm flex items-center gap-2" style={{ backgroundColor: msg.type === 'success' ? 'rgba(74,222,128,0.08)' : 'rgba(239,68,68,0.08)', border: `1px solid ${msg.type === 'success' ? 'rgba(74,222,128,0.25)' : 'rgba(239,68,68,0.25)'}`, color: msg.type === 'success' ? '#4ade80' : '#f87171' }}>
          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: msg.type === 'success' ? '#4ade80' : '#f87171' }} />
          {msg.text}
        </div>
      )}

      <div className="grid gap-4" style={{ gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr)' }}>

        {/* ── Left column ── */}
        <div className="space-y-4">

          {/* Customer */}
          <Card title="Customer" icon={<><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>}>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0"
                style={{ background: `hsl(${(order.customer?.name?.charCodeAt(0) || 0) * 37 % 360},45%,18%)`, color: `hsl(${(order.customer?.name?.charCodeAt(0) || 0) * 37 % 360},65%,62%)` }}
              >
                {order.customer?.name?.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <p className="font-semibold text-white">{order.customer?.name}</p>
                <p className="text-xs mt-0.5" style={{ color: '#71717a' }}>{order.customer?.email}</p>
                <p className="text-xs" style={{ color: '#71717a' }}>{order.customer?.phone}</p>
              </div>
            </div>
          </Card>

          {/* Shipping address */}
          <Card title="Delivery Address" icon={<><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></>} accent="#2D5016">
            <p className="font-semibold text-white">{order.shippingAddress?.name}</p>
            <p className="text-sm mt-1" style={{ color: '#a1a1aa' }}>{order.shippingAddress?.phone}</p>
            <p className="text-sm mt-0.5" style={{ color: '#a1a1aa' }}>
              {[order.shippingAddress?.address, order.shippingAddress?.city, order.shippingAddress?.district].filter(Boolean).join(', ')}
            </p>
          </Card>

          {/* Items */}
          <Card title="Order Items" icon={<><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></>} accent="#8b5cf6">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: '1px solid #1c1c1e' }}>
                  {['Product', 'Qty', 'Price', 'Total'].map(h => (
                    <th key={h} className="pb-3 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: '#3f3f46' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {order.items?.map((item, i) => (
                  <tr key={i} style={{ borderBottom: i < (order.items.length - 1) ? '1px solid #1c1c1e' : 'none' }}>
                    <td className="py-3 font-medium text-white">{item.name?.bn || item.name?.en || item.name}</td>
                    <td className="py-3 text-sm" style={{ color: '#71717a' }}>×{item.quantity}</td>
                    <td className="py-3 text-sm" style={{ color: '#71717a' }}>৳{item.price}</td>
                    <td className="py-3 font-semibold text-white">৳{item.subtotal}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-4 pt-4 space-y-2" style={{ borderTop: '1px solid #1c1c1e' }}>
              <div className="flex justify-between text-sm" style={{ color: '#71717a' }}>
                <span>Subtotal</span><span>৳{order.subtotal}</span>
              </div>
              {order.discountAmount > 0 && (
                <div className="flex justify-between text-sm" style={{ color: '#4ade80' }}>
                  <span>Discount</span><span>−৳{order.discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between text-sm" style={{ color: '#71717a' }}>
                <span>Delivery</span><span>৳{order.shippingCost}</span>
              </div>
              <div className="flex justify-between text-base font-bold pt-2" style={{ color: '#C4813A', borderTop: '1px solid #27272a' }}>
                <span>Total</span><span>৳{order.total}</span>
              </div>
            </div>
          </Card>

          {/* Delivery updates timeline */}
          {order.deliveryUpdates?.length > 0 && (
            <Card title="Delivery Timeline" icon={<><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>} accent="#06b6d4">
              <div className="space-y-0">
                {[...order.deliveryUpdates].reverse().map((u, i, arr) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1" style={{ backgroundColor: i === 0 ? '#22d3ee' : '#27272a' }} />
                      {i < arr.length - 1 && <div className="w-px flex-1 mt-1" style={{ backgroundColor: '#27272a', minHeight: '20px' }} />}
                    </div>
                    <div className="pb-4 min-w-0">
                      <p className="text-xs font-medium text-white">{u.message || u.status}</p>
                      <p className="text-xs mt-0.5" style={{ color: '#52525b' }}>
                        {new Date(u.timestamp).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        {/* ── Right column ── */}
        <div className="space-y-4">

          {/* Status update */}
          <Card title="Update Status" icon={<><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></>}>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: '#71717a' }}>Status</label>
                <select
                  value={newStatus}
                  onChange={e => setNewStatus(e.target.value)}
                  style={{ ...inputStyle, cursor: 'pointer' }}
                  onFocus={e => e.target.style.borderColor = '#C4813A'}
                  onBlur={e => e.target.style.borderColor = '#3f3f46'}
                >
                  {STATUSES.map(s => (
                    <option key={s} value={s}>{STATUS_CFG[s]?.label || s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: '#71717a' }}>Internal Notes</label>
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Add a note about this order…"
                  style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit', lineHeight: '1.6' }}
                  onFocus={e => e.target.style.borderColor = '#C4813A'}
                  onBlur={e => e.target.style.borderColor = '#3f3f46'}
                />
              </div>
              <button
                onClick={handleSave}
                disabled={saving}
                className="w-full py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80 disabled:opacity-50 flex items-center justify-center gap-2"
                style={{ backgroundColor: '#C4813A', color: '#fff' }}
              >
                {saving && <Spinner />}
                {saving ? 'Saving…' : 'Save Changes'}
              </button>
            </div>
          </Card>

          {/* Steadfast */}
          <Card title="Steadfast Courier" icon={<><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></>} accent="#2D5016">
            {order.steadfastConsignmentId ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400" />
                  <span className="text-xs font-semibold" style={{ color: '#4ade80' }}>Shipment Created</span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span style={{ color: '#52525b' }}>Consignment ID</span>
                    <span className="font-mono text-white">{order.steadfastConsignmentId}</span>
                  </div>
                  {order.steadfastTrackingCode && (
                    <div className="flex justify-between text-xs">
                      <span style={{ color: '#52525b' }}>Tracking Code</span>
                      <span className="font-mono font-bold" style={{ color: '#C4813A' }}>{order.steadfastTrackingCode}</span>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs" style={{ color: '#52525b' }}>No shipment created yet. This will book the delivery with Steadfast.</p>
                <button
                  onClick={handleShip}
                  disabled={shipping}
                  className="w-full py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80 disabled:opacity-50 flex items-center justify-center gap-2"
                  style={{ backgroundColor: '#2D5016', color: '#FAF7F0' }}
                >
                  {shipping && <Spinner />}
                  {shipping ? 'Creating…' : 'Create Steadfast Shipment'}
                </button>
              </div>
            )}
          </Card>

          {/* Fraud check */}
          <FraudWidget phone={order.shippingAddress?.phone || order.customer?.phone} token={token} />

          {/* Order meta */}
          <Card title="Order Info" icon={<><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>} accent="#52525b">
            <dl className="space-y-2 text-xs">
              {[
                { label: 'Placed on', value: new Date(order.createdAt).toLocaleString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) },
                { label: 'Payment', value: 'Cash on Delivery' },
                { label: 'Order ID', value: order.id, mono: true },
              ].map(r => (
                <div key={r.label} className="flex justify-between gap-4">
                  <dt style={{ color: '#52525b' }}>{r.label}</dt>
                  <dd className={`text-right font-medium text-white ${r.mono ? 'font-mono text-xs' : ''}`} style={r.mono ? { fontSize: '10px' } : {}}>{r.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </div>
    </div>
  )
}
