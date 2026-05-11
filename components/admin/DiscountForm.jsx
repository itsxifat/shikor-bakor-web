'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const inputStyle = { backgroundColor: '#1c1c1e', border: '1.5px solid #3f3f46', color: '#e4e4e7', padding: '10px 12px', borderRadius: '8px', fontSize: '14px', outline: 'none', width: '100%', boxSizing: 'border-box', transition: 'border-color 0.2s' }
const labelStyle = { display: 'block', fontSize: '12px', fontWeight: '600', color: '#71717a', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.05em' }

export default function DiscountForm({ initial = {} }) {
  const router = useRouter()
  const [form, setForm] = useState({
    name:           initial.name || '',
    type:           initial.type || 'coupon',
    code:           initial.code || '',
    discountType:   initial.discountType || 'percentage',
    value:          initial.value || '',
    scope:          initial.scope || 'all',
    categorySlug:   initial.categorySlug || '',
    productSlug:    initial.productSlug || '',
    minOrderAmount: initial.minOrderAmount || 0,
    maxDiscount:    initial.maxDiscount || 0,
    maxUses:        initial.maxUses || 0,
    validFrom:      initial.validFrom ? initial.validFrom.slice(0, 10) : '',
    validUntil:     initial.validUntil ? initial.validUntil.slice(0, 10) : '',
    active:         initial.active !== false,
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const set = (key, val) => setForm(p => ({ ...p, [key]: val }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    const token = localStorage.getItem('sb-admin-token')
    const body = {
      ...form,
      value: Number(form.value),
      minOrderAmount: Number(form.minOrderAmount),
      maxDiscount: Number(form.maxDiscount),
      maxUses: Number(form.maxUses),
      validFrom: form.validFrom || undefined,
      validUntil: form.validUntil || undefined,
      code: form.type === 'coupon' ? form.code.toUpperCase() : undefined,
    }

    const url = initial.id ? `/api/admin/discounts/${initial.id}` : '/api/admin/discounts'
    const method = initial.id ? 'PUT' : 'POST'

    const res = await fetch(url, {
      method, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    })
    const d = await res.json()
    setSaving(false)
    if (res.ok) {
      router.push('/admin/discounts')
    } else {
      setError(d.error || 'সমস্যা হয়েছে।')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl">
      {error && (
        <div className="rounded-xl px-4 py-3 text-sm" style={{ backgroundColor: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)', color: '#f87171' }}>
          {error}
        </div>
      )}

      {/* Type toggle */}
      <div>
        <span style={labelStyle}>ধরন</span>
        <div className="grid grid-cols-2 gap-3">
          {[{ value: 'coupon', label: 'কুপন কোড' }, { value: 'auto', label: 'অটো ডিসকাউন্ট' }].map(opt => (
            <button key={opt.value} type="button" onClick={() => set('type', opt.value)} className="p-3 rounded-xl text-sm font-semibold transition-all text-left" style={form.type === opt.value ? { backgroundColor: 'rgba(196,129,58,0.12)', border: '1.5px solid #C4813A', color: '#C4813A' } : { backgroundColor: '#1c1c1e', border: '1.5px solid #3f3f46', color: '#a1a1aa' }}>
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Name */}
      <div>
        <label style={labelStyle}>নাম</label>
        <input value={form.name} onChange={e => set('name', e.target.value)} required placeholder="গ্রীষ্মকালীন ছাড়" style={inputStyle} onFocus={e => e.target.style.borderColor = '#C4813A'} onBlur={e => e.target.style.borderColor = '#3f3f46'} />
      </div>

      {/* Code (coupon only) */}
      {form.type === 'coupon' && (
        <div>
          <label style={labelStyle}>কুপন কোড</label>
          <input value={form.code} onChange={e => set('code', e.target.value.toUpperCase())} required placeholder="SAVE10" style={{ ...inputStyle, fontFamily: 'monospace', letterSpacing: '1px' }} onFocus={e => e.target.style.borderColor = '#C4813A'} onBlur={e => e.target.style.borderColor = '#3f3f46'} />
        </div>
      )}

      {/* Discount type + value */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label style={labelStyle}>ছাড়ের ধরন</label>
          <select value={form.discountType} onChange={e => set('discountType', e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }} onFocus={e => e.target.style.borderColor = '#C4813A'} onBlur={e => e.target.style.borderColor = '#3f3f46'}>
            <option value="percentage">শতকরা (%)</option>
            <option value="fixed">নির্দিষ্ট (৳)</option>
          </select>
        </div>
        <div>
          <label style={labelStyle}>মান {form.discountType === 'percentage' ? '(%)' : '(৳)'}</label>
          <input type="number" min="0" step="0.01" value={form.value} onChange={e => set('value', e.target.value)} required placeholder={form.discountType === 'percentage' ? '10' : '50'} style={inputStyle} onFocus={e => e.target.style.borderColor = '#C4813A'} onBlur={e => e.target.style.borderColor = '#3f3f46'} />
        </div>
      </div>

      {/* Scope */}
      <div>
        <label style={labelStyle}>প্রযোজ্যতা</label>
        <select value={form.scope} onChange={e => set('scope', e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }} onFocus={e => e.target.style.borderColor = '#C4813A'} onBlur={e => e.target.style.borderColor = '#3f3f46'}>
          <option value="all">সব পণ্যে</option>
          <option value="category">নির্দিষ্ট ক্যাটাগরিতে</option>
          <option value="product">নির্দিষ্ট পণ্যে</option>
        </select>
        {form.scope === 'category' && (
          <input className="mt-2" value={form.categorySlug} onChange={e => set('categorySlug', e.target.value)} placeholder="ক্যাটাগরি স্লাগ" style={inputStyle} onFocus={e => e.target.style.borderColor = '#C4813A'} onBlur={e => e.target.style.borderColor = '#3f3f46'} />
        )}
        {form.scope === 'product' && (
          <input className="mt-2" value={form.productSlug} onChange={e => set('productSlug', e.target.value)} placeholder="পণ্য স্লাগ" style={inputStyle} onFocus={e => e.target.style.borderColor = '#C4813A'} onBlur={e => e.target.style.borderColor = '#3f3f46'} />
        )}
      </div>

      {/* Min order + max discount + max uses */}
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label style={labelStyle}>সর্বনিম্ন অর্ডার (৳)</label>
          <input type="number" min="0" value={form.minOrderAmount} onChange={e => set('minOrderAmount', e.target.value)} placeholder="0" style={inputStyle} onFocus={e => e.target.style.borderColor = '#C4813A'} onBlur={e => e.target.style.borderColor = '#3f3f46'} />
          <p className="text-xs mt-1" style={{ color: '#52525b' }}>0 = কোনো সীমা নেই</p>
        </div>
        <div>
          <label style={labelStyle}>সর্বোচ্চ ছাড় (৳)</label>
          <input type="number" min="0" value={form.maxDiscount} onChange={e => set('maxDiscount', e.target.value)} placeholder="0" style={inputStyle} onFocus={e => e.target.style.borderColor = '#C4813A'} onBlur={e => e.target.style.borderColor = '#3f3f46'} />
          <p className="text-xs mt-1" style={{ color: '#52525b' }}>0 = সীমাহীন</p>
        </div>
        <div>
          <label style={labelStyle}>সর্বোচ্চ ব্যবহার</label>
          <input type="number" min="0" value={form.maxUses} onChange={e => set('maxUses', e.target.value)} placeholder="0" style={inputStyle} onFocus={e => e.target.style.borderColor = '#C4813A'} onBlur={e => e.target.style.borderColor = '#3f3f46'} />
          <p className="text-xs mt-1" style={{ color: '#52525b' }}>0 = সীমাহীন</p>
        </div>
      </div>

      {/* Date range */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label style={labelStyle}>বৈধতা শুরু</label>
          <input type="date" value={form.validFrom} onChange={e => set('validFrom', e.target.value)} style={{ ...inputStyle, colorScheme: 'dark' }} onFocus={e => e.target.style.borderColor = '#C4813A'} onBlur={e => e.target.style.borderColor = '#3f3f46'} />
        </div>
        <div>
          <label style={labelStyle}>বৈধতা শেষ</label>
          <input type="date" value={form.validUntil} onChange={e => set('validUntil', e.target.value)} style={{ ...inputStyle, colorScheme: 'dark' }} onFocus={e => e.target.style.borderColor = '#C4813A'} onBlur={e => e.target.style.borderColor = '#3f3f46'} />
        </div>
      </div>

      {/* Active toggle */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => set('active', !form.active)}
          className="relative w-11 h-6 rounded-full transition-colors"
          style={{ backgroundColor: form.active ? '#C4813A' : '#27272a' }}
        >
          <span className="absolute top-1 w-4 h-4 rounded-full bg-white transition-transform" style={{ left: form.active ? '24px' : '4px', transform: 'none' }} />
        </button>
        <span className="text-sm" style={{ color: '#a1a1aa' }}>{form.active ? 'সক্রিয়' : 'নিষ্ক্রিয়'}</span>
      </div>

      <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-80 disabled:opacity-50" style={{ backgroundColor: '#C4813A' }}>
        {saving ? 'সেভ হচ্ছে...' : (initial.id ? 'আপডেট করুন' : 'তৈরি করুন')}
      </button>
    </form>
  )
}
