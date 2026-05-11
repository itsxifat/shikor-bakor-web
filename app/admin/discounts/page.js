'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function AdminDiscountsPage() {
  const [discounts, setDiscounts] = useState([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('coupon')
  const [msg, setMsg] = useState(null)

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
      flash('success', 'আপডেট হয়েছে।')
    }
  }

  const filtered = discounts.filter(d => d.type === tab)

  return (
    <div className="p-4 md:p-8">
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-xl font-bold text-white">ডিসকাউন্ট</h1>
        <Link href="/admin/discounts/new" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold" style={{ backgroundColor: '#C4813A', color: '#fff' }}>
          + নতুন তৈরি করুন
        </Link>
      </div>

      {msg && (
        <div className="mb-4 rounded-xl px-4 py-3 text-sm" style={{ backgroundColor: msg.type === 'success' ? 'rgba(74,222,128,0.1)' : 'rgba(248,113,113,0.1)', border: `1px solid ${msg.type === 'success' ? 'rgba(74,222,128,0.3)' : 'rgba(248,113,113,0.3)'}`, color: msg.type === 'success' ? '#4ade80' : '#f87171' }}>
          {msg.text}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 mb-6 p-1 rounded-xl w-fit" style={{ backgroundColor: '#1c1c1e' }}>
        {[{ key: 'coupon', label: 'কুপন কোড' }, { key: 'auto', label: 'অটো ডিসকাউন্ট' }].map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} className="px-4 py-2 rounded-lg text-sm font-semibold transition-all" style={tab === t.key ? { backgroundColor: '#C4813A', color: '#fff' } : { backgroundColor: 'transparent', color: '#71717a' }}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #27272a' }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: '#111113', borderBottom: '1px solid #27272a' }}>
              {[tab === 'coupon' ? 'কোড' : 'নাম', 'ছাড়', 'ব্যবহার', 'বৈধতা', 'স্ট্যাটাস', ''].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: '#52525b' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} className="px-4 py-12 text-center" style={{ color: '#52525b' }}>লোড হচ্ছে...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={6} className="px-4 py-12 text-center" style={{ color: '#52525b' }}>কোনো ডিসকাউন্ট নেই।</td></tr>
            ) : filtered.map((d, i) => (
              <tr key={d.id} style={{ backgroundColor: i % 2 === 0 ? '#111113' : '#0d0d0f', borderBottom: '1px solid #27272a' }}>
                <td className="px-4 py-3 font-mono font-semibold" style={{ color: '#e4e4e7' }}>{d.code || d.name}</td>
                <td className="px-4 py-3" style={{ color: '#a1a1aa' }}>
                  {d.discountType === 'percentage' ? `${d.value}%` : `৳${d.value}`}
                  {d.maxDiscount > 0 && ` (সর্বোচ্চ ৳${d.maxDiscount})`}
                </td>
                <td className="px-4 py-3" style={{ color: '#a1a1aa' }}>
                  {d.usedCount}
                  {d.maxUses > 0 && `/${d.maxUses}`}
                </td>
                <td className="px-4 py-3 text-xs" style={{ color: '#71717a' }}>
                  {d.validUntil ? new Date(d.validUntil).toLocaleDateString('en-GB') : 'সীমাহীন'}
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => handleToggleActive(d)} className="text-xs px-2.5 py-1 rounded-lg font-medium transition-opacity hover:opacity-80" style={{ backgroundColor: d.active ? 'rgba(74,222,128,0.12)' : 'rgba(239,68,68,0.12)', color: d.active ? '#4ade80' : '#f87171', border: 'none', cursor: 'pointer' }}>
                    {d.active ? 'সক্রিয়' : 'নিষ্ক্রিয়'}
                  </button>
                </td>
                <td className="px-4 py-3 text-xs font-semibold" style={{ color: '#C4813A' }}></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
