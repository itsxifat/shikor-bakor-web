'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'

const STATUSES = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']
const STATUS_LABELS = { pending: 'অপেক্ষমাণ', confirmed: 'নিশ্চিত', processing: 'প্রক্রিয়াকরণ', shipped: 'পাঠানো', delivered: 'পৌঁছে গেছে', cancelled: 'বাতিল' }

const inputStyle = { backgroundColor: '#1c1c1e', border: '1.5px solid #3f3f46', color: '#e4e4e7', padding: '10px 12px', borderRadius: '8px', fontSize: '14px', outline: 'none', width: '100%', boxSizing: 'border-box' }

export default function AdminOrderDetailPage() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [newStatus, setNewStatus] = useState('')
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)
  const [shipping, setShipping] = useState(false)
  const [msg, setMsg] = useState(null)

  const flash = (type, text) => { setMsg({ type, text }); setTimeout(() => setMsg(null), 5000) }

  useEffect(() => {
    const token = localStorage.getItem('sb-admin-token')
    fetch(`/api/admin/orders/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(d => {
        setOrder(d)
        setNewStatus(d.status)
        setNotes(d.notes || '')
        setLoading(false)
      })
  }, [id])

  const handleSave = async () => {
    setSaving(true)
    const token = localStorage.getItem('sb-admin-token')
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status: newStatus, notes }),
    })
    const d = await res.json()
    setSaving(false)
    if (res.ok) { setOrder(d); flash('success', 'অর্ডার আপডেট হয়েছে।') }
    else flash('error', d.error || 'সমস্যা হয়েছে।')
  }

  const handleShip = async () => {
    if (!confirm('এই অর্ডারের জন্য Steadfast শিপমেন্ট তৈরি করবেন?')) return
    setShipping(true)
    const token = localStorage.getItem('sb-admin-token')
    const res = await fetch(`/api/admin/orders/${id}/ship`, {
      method: 'POST', headers: { Authorization: `Bearer ${token}` },
    })
    const d = await res.json()
    setShipping(false)
    if (res.ok) { setOrder(d.order); flash('success', `শিপমেন্ট তৈরি! ট্র্যাকিং: ${d.trackingCode}`) }
    else flash('error', d.error || 'শিপমেন্ট তৈরি করা যায়নি।')
  }

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#C4813A', borderTopColor: 'transparent' }} /></div>

  if (!order || order.error) return <div className="p-8 text-red-400">{order?.error || 'অর্ডার পাওয়া যায়নি।'}</div>

  return (
    <div className="p-4 md:p-8 max-w-4xl">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/orders" className="text-sm" style={{ color: '#71717a' }}>← অর্ডার</Link>
        <span style={{ color: '#27272a' }}>/</span>
        <h1 className="text-lg font-bold text-white">{order.orderNumber}</h1>
      </div>

      {msg && (
        <div className="mb-4 rounded-xl px-4 py-3 text-sm" style={{ backgroundColor: msg.type === 'success' ? 'rgba(74,222,128,0.1)' : 'rgba(248,113,113,0.1)', border: `1px solid ${msg.type === 'success' ? 'rgba(74,222,128,0.3)' : 'rgba(248,113,113,0.3)'}`, color: msg.type === 'success' ? '#4ade80' : '#f87171' }}>
          {msg.text}
        </div>
      )}

      <div className="grid gap-4" style={{ gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr)' }}>
        {/* Left */}
        <div className="space-y-4">
          {/* Customer */}
          <div className="rounded-2xl p-5" style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}>
            <h2 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: '#71717a' }}>গ্রাহক তথ্য</h2>
            <p className="text-sm text-white font-semibold">{order.customer?.name}</p>
            <p className="text-sm" style={{ color: '#a1a1aa' }}>{order.customer?.email}</p>
            <p className="text-sm" style={{ color: '#a1a1aa' }}>{order.customer?.phone}</p>
          </div>

          {/* Shipping */}
          <div className="rounded-2xl p-5" style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}>
            <h2 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: '#71717a' }}>ডেলিভারি ঠিকানা</h2>
            <p className="text-sm text-white font-semibold">{order.shippingAddress?.name}</p>
            <p className="text-sm" style={{ color: '#a1a1aa' }}>{order.shippingAddress?.phone}</p>
            <p className="text-sm" style={{ color: '#a1a1aa' }}>{order.shippingAddress?.address}, {order.shippingAddress?.city}, {order.shippingAddress?.district}</p>
          </div>

          {/* Items */}
          <div className="rounded-2xl p-5" style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}>
            <h2 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: '#71717a' }}>পণ্য</h2>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: '1px solid #27272a' }}>
                  {['পণ্য', 'পরিমাণ', 'দাম', 'সাবটোটাল'].map(h => (
                    <th key={h} className="pb-2 text-left text-xs font-semibold uppercase" style={{ color: '#52525b' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {order.items?.map((item, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #1c1c1e' }}>
                    <td className="py-2 text-white">{item.name?.bn || item.name?.en || item.name}</td>
                    <td className="py-2" style={{ color: '#a1a1aa' }}>{item.quantity}</td>
                    <td className="py-2" style={{ color: '#a1a1aa' }}>৳{item.price}</td>
                    <td className="py-2 font-semibold" style={{ color: '#e4e4e7' }}>৳{item.subtotal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-4 space-y-1 text-sm">
              <div className="flex justify-between" style={{ color: '#71717a' }}><span>সাবটোটাল</span><span>৳{order.subtotal}</span></div>
              {order.discountAmount > 0 && <div className="flex justify-between" style={{ color: '#4ade80' }}><span>ডিসকাউন্ট</span><span>-৳{order.discountAmount}</span></div>}
              <div className="flex justify-between" style={{ color: '#71717a' }}><span>ডেলিভারি</span><span>৳{order.shippingCost}</span></div>
              <div className="flex justify-between font-bold text-base" style={{ color: '#C4813A', borderTop: '1px solid #27272a', paddingTop: '8px', marginTop: '8px' }}>
                <span>মোট</span><span>৳{order.total}</span>
              </div>
            </div>
          </div>

          {/* Delivery updates */}
          {order.deliveryUpdates?.length > 0 && (
            <div className="rounded-2xl p-5" style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}>
              <h2 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: '#71717a' }}>ডেলিভারি আপডেট</h2>
              <div className="space-y-2">
                {[...order.deliveryUpdates].reverse().map((u, i) => (
                  <div key={i} className="flex gap-3 text-sm">
                    <span className="shrink-0 text-xs" style={{ color: '#52525b' }}>{new Date(u.timestamp).toLocaleString('en-GB')}</span>
                    <span style={{ color: '#a1a1aa' }}>{u.message || u.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right */}
        <div className="space-y-4">
          {/* Status */}
          <div className="rounded-2xl p-5" style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}>
            <h2 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: '#71717a' }}>স্ট্যাটাস পরিবর্তন</h2>
            <select value={newStatus} onChange={e => setNewStatus(e.target.value)} style={{ ...inputStyle, cursor: 'pointer', marginBottom: '12px' }} onFocus={e => e.target.style.borderColor = '#C4813A'} onBlur={e => e.target.style.borderColor = '#3f3f46'}>
              {STATUSES.map(s => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
            </select>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: '#71717a' }}>নোট</label>
              <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }} onFocus={e => e.target.style.borderColor = '#C4813A'} onBlur={e => e.target.style.borderColor = '#3f3f46'} />
            </div>
            <button onClick={handleSave} disabled={saving} className="mt-3 w-full py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80 disabled:opacity-50" style={{ backgroundColor: '#C4813A', color: '#fff' }}>
              {saving ? 'সেভ হচ্ছে...' : 'সেভ করুন'}
            </button>
          </div>

          {/* Steadfast */}
          <div className="rounded-2xl p-5" style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}>
            <h2 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: '#71717a' }}>Steadfast শিপমেন্ট</h2>
            {order.steadfastConsignmentId ? (
              <div>
                <p className="text-xs" style={{ color: '#4ade80', marginBottom: '8px' }}>শিপমেন্ট তৈরি হয়েছে</p>
                <p className="text-xs" style={{ color: '#71717a' }}>কনসাইনমেন্ট ID: <span className="text-white font-mono">{order.steadfastConsignmentId}</span></p>
                {order.steadfastTrackingCode && (
                  <p className="text-xs mt-1" style={{ color: '#71717a' }}>ট্র্যাকিং: <span className="text-white font-mono font-bold">{order.steadfastTrackingCode}</span></p>
                )}
              </div>
            ) : (
              <button onClick={handleShip} disabled={shipping} className="w-full py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80 disabled:opacity-50" style={{ backgroundColor: '#2D5016', color: '#FAF7F0' }}>
                {shipping ? 'তৈরি হচ্ছে...' : 'Steadfast শিপমেন্ট তৈরি করুন'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
