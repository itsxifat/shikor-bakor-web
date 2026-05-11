'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const STATUS = {
  pending:    { bg: 'rgba(251,191,36,0.1)',  border: 'rgba(251,191,36,0.3)',  color: '#b45309', dot: '#f59e0b', label: 'অপেক্ষমাণ' },
  confirmed:  { bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.2)',  color: '#1d4ed8', dot: '#3b82f6', label: 'নিশ্চিত' },
  processing: { bg: 'rgba(139,92,246,0.08)', border: 'rgba(139,92,246,0.2)',  color: '#6d28d9', dot: '#8b5cf6', label: 'প্রক্রিয়াকরণ' },
  shipped:    { bg: 'rgba(6,182,212,0.08)',  border: 'rgba(6,182,212,0.2)',   color: '#0e7490', dot: '#06b6d4', label: 'পাঠানো হয়েছে' },
  delivered:  { bg: 'rgba(45,80,22,0.09)',   border: 'rgba(45,80,22,0.2)',    color: '#2D5016', dot: '#4ade80', label: 'পৌঁছে গেছে' },
  cancelled:  { bg: 'rgba(220,38,38,0.07)',  border: 'rgba(220,38,38,0.15)', color: '#dc2626', dot: '#f87171', label: 'বাতিল' },
}

function StatusBadge({ status }) {
  const s = STATUS[status] || { bg: '#f5f5f5', border: '#ddd', color: '#666', dot: '#999', label: status }
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '6px',
      padding: '5px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600',
      backgroundColor: s.bg, color: s.color, border: `1px solid ${s.border}`,
    }}>
      <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: s.dot, flexShrink: 0 }} />
      {s.label}
    </span>
  )
}

export default function OrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/orders')
      .then(r => r.json())
      .then(d => { setOrders(Array.isArray(d) ? d : []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  if (loading) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 20px', gap: '16px' }}>
      <div style={{ width: '40px', height: '40px', border: '3px solid rgba(196,129,58,0.2)', borderTopColor: '#C4813A', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <p style={{ color: '#9e8f7a', fontSize: '14px', margin: 0 }}>অর্ডার লোড হচ্ছে...</p>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )

  if (orders.length === 0) return (
    <div style={{
      backgroundColor: '#fff', borderRadius: '16px', padding: '64px 24px',
      textAlign: 'center', boxShadow: '0 2px 16px rgba(44,35,22,0.07)',
      border: '1px solid rgba(44,35,22,0.06)',
    }}>
      <div style={{
        width: '72px', height: '72px', borderRadius: '50%',
        backgroundColor: 'rgba(45,80,22,0.07)', margin: '0 auto 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg width="32" height="32" fill="none" stroke="#2D5016" strokeWidth="1.5" viewBox="0 0 24 24">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
      </div>
      <h3 style={{ margin: '0 0 8px', color: '#2C2316', fontSize: '17px', fontWeight: '700' }}>কোনো অর্ডার নেই</h3>
      <p style={{ color: '#9e8f7a', fontSize: '14px', margin: '0 0 28px', lineHeight: 1.6 }}>আপনি এখনো কোনো অর্ডার দেননি।<br />পছন্দের পণ্য বেছে নিন এবং অর্ডার করুন।</p>
      <Link href="/products" style={{
        display: 'inline-flex', alignItems: 'center', gap: '8px',
        padding: '12px 28px', backgroundColor: '#2D5016', color: '#FAF7F0',
        textDecoration: 'none', borderRadius: '10px', fontWeight: '600', fontSize: '14px',
      }}>
        পণ্য দেখুন
        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </Link>
    </div>
  )

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '8px' }}>
        <h1 style={{ margin: 0, color: '#2C2316', fontSize: '20px', fontWeight: '700' }}>অর্ডার ইতিহাস</h1>
        <span style={{ fontSize: '13px', color: '#9e8f7a', fontWeight: '500' }}>{orders.length}টি অর্ডার</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {orders.map((order, i) => (
          <div
            key={order.id}
            style={{
              backgroundColor: '#fff', borderRadius: '14px',
              boxShadow: '0 2px 16px rgba(44,35,22,0.07)',
              border: '1px solid rgba(44,35,22,0.06)',
              overflow: 'hidden',
              transition: 'box-shadow 0.2s',
            }}
          >
            {/* Card header */}
            <div
              className="flex items-center justify-between flex-wrap gap-3 px-4 sm:px-5 py-3.5"
              style={{ borderBottom: '1px solid rgba(44,35,22,0.05)', backgroundColor: '#fdfaf6' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '10px',
                  backgroundColor: 'rgba(45,80,22,0.1)', color: '#2D5016',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                    <line x1="3" y1="6" x2="21" y2="6"/>
                    <path d="M16 10a4 4 0 0 1-8 0"/>
                  </svg>
                </div>
                <div>
                  <p style={{ margin: 0, fontWeight: '700', color: '#2C2316', fontSize: '14px', letterSpacing: '0.03em' }}>
                    {order.orderNumber}
                  </p>
                  <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#9e8f7a' }}>
                    {new Date(order.createdAt).toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <StatusBadge status={order.status} />
                <span style={{ fontWeight: '700', color: '#C4813A', fontSize: '17px' }}>৳{order.total}</span>
              </div>
            </div>

            {/* Card body */}
            <div className="flex items-center justify-between flex-wrap gap-2 px-4 sm:px-5 py-3.5">
              <p style={{ margin: 0, fontSize: '13px', color: '#9e8f7a' }}>
                {order.items?.length || 0}টি পণ্য
                {order.items?.[0]?.product?.name && (
                  <> · <span style={{ color: '#6b5c48' }}>{typeof order.items[0].product.name === 'object' ? order.items[0].product.name.bn : order.items[0].product.name}{order.items.length > 1 ? ` এবং আরও ${order.items.length - 1}টি` : ''}</span></>
                )}
              </p>
              {order.steadfastTrackingCode && (
                <span style={{ fontSize: '12px', color: '#9e8f7a', backgroundColor: 'rgba(44,35,22,0.05)', padding: '4px 10px', borderRadius: '6px' }}>
                  ট্র্যাকিং: <strong style={{ color: '#2D5016' }}>{order.steadfastTrackingCode}</strong>
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
