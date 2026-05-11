'use client'

import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

const STEPS = [
  { key: 'pending',    label: 'অপেক্ষমাণ' },
  { key: 'confirmed',  label: 'নিশ্চিত' },
  { key: 'processing', label: 'প্রক্রিয়াকরণ' },
  { key: 'shipped',    label: 'পাঠানো হয়েছে' },
  { key: 'delivered',  label: 'পৌঁছে গেছে' },
]

function TrackContent() {
  const params = useSearchParams()
  const [query, setQuery] = useState(params.get('order') || '')
  const [loading, setLoading] = useState(false)
  const [order, setOrder] = useState(null)
  const [error, setError] = useState('')

  const handleSearch = async (e) => {
    if (e) e.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    setError('')
    setOrder(null)
    try {
      const res = await fetch(`/api/track?q=${encodeURIComponent(query.trim())}`)
      const d = await res.json()
      if (res.ok) setOrder(d)
      else setError(d.error || 'অর্ডার পাওয়া যায়নি।')
    } catch { setError('সংযোগ সমস্যা।') }
    setLoading(false)
  }

  const currentStep = order?.status === 'cancelled' ? -1 : STEPS.findIndex(s => s.key === order?.status)

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FAF7F0', paddingTop: '100px', paddingBottom: '64px' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 20px' }}>
        <h1 style={{ color: '#2D5016', fontSize: '28px', fontWeight: '700', margin: '0 0 8px' }}>অর্ডার ট্র্যাক করুন</h1>
        <p style={{ color: '#9e8f7a', margin: '0 0 32px', fontSize: '15px' }}>অর্ডার নম্বর দিয়ে আপনার ডেলিভারি স্ট্যাটাস জানুন</p>

        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px', marginBottom: '32px' }}>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="SB-20260511-XXXX"
            style={{ flex: 1, padding: '13px 16px', borderRadius: '12px', border: '1.5px solid rgba(44,35,22,0.2)', backgroundColor: '#fff', color: '#2C2316', fontSize: '15px', outline: 'none', fontFamily: 'inherit' }}
            onFocus={e => e.target.style.borderColor = '#2D5016'}
            onBlur={e => e.target.style.borderColor = 'rgba(44,35,22,0.2)'}
          />
          <button
            type="submit"
            disabled={loading}
            style={{ padding: '13px 24px', backgroundColor: '#2D5016', color: '#FAF7F0', border: 'none', borderRadius: '12px', fontWeight: '600', fontSize: '15px', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}
          >
            {loading ? '...' : 'খুঁজুন'}
          </button>
        </form>

        {error && (
          <div style={{ padding: '16px', backgroundColor: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '12px', color: '#dc2626', fontSize: '14px', marginBottom: '24px' }}>{error}</div>
        )}

        {order && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Order info */}
            <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(44,35,22,0.06)', border: '1px solid rgba(44,35,22,0.06)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <p style={{ margin: '0 0 4px', fontWeight: '700', color: '#2D5016', fontSize: '18px' }}>{order.orderNumber}</p>
                  <p style={{ margin: 0, fontSize: '13px', color: '#9e8f7a' }}>
                    {new Date(order.createdAt).toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </div>
                <p style={{ margin: 0, fontWeight: '700', color: '#C4813A', fontSize: '18px' }}>৳{order.total}</p>
              </div>

              {order.steadfastTrackingCode && (
                <div style={{ marginTop: '16px', padding: '12px 16px', backgroundColor: '#f7f3ed', borderRadius: '10px' }}>
                  <p style={{ margin: '0 0 2px', fontSize: '12px', color: '#9e8f7a' }}>Steadfast ট্র্যাকিং কোড</p>
                  <p style={{ margin: 0, fontWeight: '700', color: '#2D5016', fontSize: '16px', letterSpacing: '1px' }}>{order.steadfastTrackingCode}</p>
                </div>
              )}
            </div>

            {/* Status timeline */}
            {order.status !== 'cancelled' ? (
              <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(44,35,22,0.06)', border: '1px solid rgba(44,35,22,0.06)' }}>
                <h2 style={{ margin: '0 0 24px', color: '#2D5016', fontSize: '15px', fontWeight: '700' }}>ডেলিভারি স্ট্যাটাস</h2>
                <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '0' }}>
                  {STEPS.map((step, i) => {
                    const done = i <= currentStep
                    const active = i === currentStep
                    return (
                      <div key={step.key} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', paddingBottom: i < STEPS.length - 1 ? '20px' : 0, position: 'relative' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                          <div style={{ width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: done ? '#2D5016' : 'rgba(44,35,22,0.1)', transition: 'background 0.3s' }}>
                            {done ? (
                              <svg width="14" height="14" fill="none" stroke="#FAF7F0" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                            ) : (
                              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'rgba(44,35,22,0.3)' }} />
                            )}
                          </div>
                          {i < STEPS.length - 1 && (
                            <div style={{ width: '2px', flex: 1, minHeight: '20px', backgroundColor: done && i < currentStep ? '#2D5016' : 'rgba(44,35,22,0.1)', marginTop: '2px', transition: 'background 0.3s' }} />
                          )}
                        </div>
                        <div style={{ paddingTop: '4px' }}>
                          <p style={{ margin: 0, fontSize: '14px', fontWeight: active ? '700' : done ? '600' : '400', color: active ? '#C4813A' : done ? '#2D5016' : '#9e8f7a' }}>{step.label}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ) : (
              <div style={{ backgroundColor: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '16px', padding: '24px', textAlign: 'center' }}>
                <p style={{ margin: 0, color: '#dc2626', fontWeight: '700', fontSize: '16px' }}>অর্ডার বাতিল হয়েছে</p>
              </div>
            )}

            {/* Delivery updates */}
            {order.deliveryUpdates?.length > 0 && (
              <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(44,35,22,0.06)', border: '1px solid rgba(44,35,22,0.06)' }}>
                <h2 style={{ margin: '0 0 16px', color: '#2D5016', fontSize: '15px', fontWeight: '700' }}>আপডেট লগ</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[...order.deliveryUpdates].reverse().map((u, i) => (
                    <div key={i} style={{ display: 'flex', gap: '12px', fontSize: '13px' }}>
                      <span style={{ color: '#9e8f7a', whiteSpace: 'nowrap', flexShrink: 0 }}>{new Date(u.timestamp).toLocaleDateString('bn-BD')}</span>
                      <span style={{ color: '#2C2316' }}>{u.message || u.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default function TrackPage() {
  return <Suspense><TrackContent /></Suspense>
}
