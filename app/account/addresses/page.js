'use client'

import { useState, useEffect } from 'react'

const inputStyle = { width: '100%', boxSizing: 'border-box', padding: '10px 12px', borderRadius: '8px', border: '1.5px solid rgba(44,35,22,0.2)', backgroundColor: '#fff', color: '#2C2316', fontSize: '14px', outline: 'none', transition: 'border-color 0.2s' }

const emptyForm = { label: '', name: '', phone: '', address: '', city: '', district: '', isDefault: false }

export default function AddressesPage() {
  const [addresses, setAddresses] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(emptyForm)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState(null)

  const flash = (type, text) => { setMsg({ type, text }); setTimeout(() => setMsg(null), 3000) }

  useEffect(() => {
    fetch('/api/user/addresses')
      .then(r => r.json())
      .then(d => { setAddresses(Array.isArray(d) ? d : []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    const res = await fetch('/api/user/addresses', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    const d = await res.json()
    setSaving(false)
    if (res.ok) {
      setAddresses(Array.isArray(d) ? d : [])
      setForm(emptyForm)
      setShowForm(false)
      flash('success', 'ঠিকানা সংরক্ষিত হয়েছে।')
    } else { flash('error', d.error || 'সমস্যা হয়েছে।') }
  }

  const handleDelete = async (id) => {
    if (!confirm('এই ঠিকানা মুছে ফেলবেন?')) return
    const res = await fetch(`/api/user/addresses?id=${id}`, { method: 'DELETE' })
    const d = await res.json()
    if (res.ok) { setAddresses(Array.isArray(d) ? d : []); flash('success', 'ঠিকানা মুছে ফেলা হয়েছে।') }
  }

  const handleSetDefault = async (id) => {
    const res = await fetch(`/api/user/addresses?id=${id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isDefault: true }),
    })
    const d = await res.json()
    if (res.ok) setAddresses(Array.isArray(d) ? d : [])
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ margin: 0, color: '#2D5016', fontSize: '22px', fontWeight: '700' }}>সংরক্ষিত ঠিকানা</h1>
        <button onClick={() => setShowForm(v => !v)} style={{ padding: '8px 20px', backgroundColor: showForm ? '#9e8f7a' : '#2D5016', color: '#FAF7F0', border: 'none', borderRadius: '8px', fontWeight: '600', fontSize: '13px', cursor: 'pointer' }}>
          {showForm ? 'বাতিল' : '+ নতুন ঠিকানা'}
        </button>
      </div>

      {msg && (
        <div style={{ marginBottom: '16px', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', backgroundColor: msg.type === 'success' ? 'rgba(74,222,128,0.1)' : 'rgba(239,68,68,0.08)', border: `1px solid ${msg.type === 'success' ? 'rgba(74,222,128,0.3)' : 'rgba(239,68,68,0.2)'}`, color: msg.type === 'success' ? '#16a34a' : '#dc2626' }}>{msg.text}</div>
      )}

      {showForm && (
        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', marginBottom: '16px', boxShadow: '0 2px 12px rgba(44,35,22,0.06)', border: '1px solid rgba(44,35,22,0.06)' }}>
          <h2 style={{ margin: '0 0 20px', color: '#2D5016', fontSize: '16px', fontWeight: '700' }}>নতুন ঠিকানা</h2>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '14px', gridTemplateColumns: '1fr 1fr' }}>
            {[
              { key: 'label', label: 'লেবেল (যেমন: বাড়ি)', span: 2 },
              { key: 'name', label: 'নাম', required: true },
              { key: 'phone', label: 'ফোন', required: true },
              { key: 'address', label: 'সম্পূর্ণ ঠিকানা', span: 2, required: true },
              { key: 'city', label: 'শহর/উপজেলা', required: true },
              { key: 'district', label: 'জেলা', required: true },
            ].map(f => (
              <div key={f.key} style={{ gridColumn: f.span === 2 ? 'span 2' : undefined }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#2C2316', marginBottom: '5px' }}>{f.label}</label>
                <input value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} required={f.required} style={inputStyle} onFocus={e => e.target.style.borderColor = '#2D5016'} onBlur={e => e.target.style.borderColor = 'rgba(44,35,22,0.2)'} />
              </div>
            ))}
            <div style={{ gridColumn: 'span 2', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="checkbox" id="isDefault" checked={form.isDefault} onChange={e => setForm(p => ({ ...p, isDefault: e.target.checked }))} style={{ accentColor: '#2D5016', width: '16px', height: '16px' }} />
              <label htmlFor="isDefault" style={{ fontSize: '13px', color: '#2C2316', cursor: 'pointer' }}>ডিফল্ট ঠিকানা হিসেবে সেট করুন</label>
            </div>
            <div style={{ gridColumn: 'span 2' }}>
              <button type="submit" disabled={saving} style={{ padding: '10px 24px', backgroundColor: '#C4813A', color: '#FAF7F0', border: 'none', borderRadius: '8px', fontWeight: '600', fontSize: '14px', cursor: saving ? 'not-allowed' : 'pointer', opacity: saving ? 0.7 : 1 }}>
                {saving ? 'সংরক্ষণ হচ্ছে...' : 'সংরক্ষণ করুন'}
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '48px' }}>
          <div style={{ width: '32px', height: '32px', border: '3px solid rgba(196,129,58,0.3)', borderTopColor: '#C4813A', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </div>
      ) : addresses.length === 0 ? (
        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '48px', textAlign: 'center', boxShadow: '0 2px 12px rgba(44,35,22,0.06)', border: '1px solid rgba(44,35,22,0.06)' }}>
          <p style={{ color: '#9e8f7a', fontSize: '15px', margin: 0 }}>কোনো সংরক্ষিত ঠিকানা নেই।</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
          {addresses.map(addr => (
            <div key={addr._id} style={{ backgroundColor: '#fff', borderRadius: '14px', padding: '20px', boxShadow: '0 2px 12px rgba(44,35,22,0.06)', border: `1.5px solid ${addr.isDefault ? '#C4813A' : 'rgba(44,35,22,0.06)'}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <p style={{ margin: 0, fontWeight: '700', color: '#2D5016', fontSize: '14px' }}>{addr.label || 'ঠিকানা'}</p>
                {addr.isDefault && <span style={{ fontSize: '11px', padding: '2px 8px', backgroundColor: 'rgba(196,129,58,0.15)', color: '#C4813A', borderRadius: '10px', fontWeight: '600' }}>ডিফল্ট</span>}
              </div>
              <p style={{ margin: '0 0 4px', fontSize: '13px', color: '#2C2316', fontWeight: '600' }}>{addr.name}</p>
              <p style={{ margin: '0 0 4px', fontSize: '13px', color: '#9e8f7a' }}>{addr.phone}</p>
              <p style={{ margin: 0, fontSize: '13px', color: '#9e8f7a', lineHeight: '1.5' }}>{addr.address}, {addr.city}, {addr.district}</p>
              <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
                {!addr.isDefault && (
                  <button onClick={() => handleSetDefault(addr._id)} style={{ fontSize: '12px', padding: '5px 12px', backgroundColor: 'transparent', border: '1px solid #2D5016', borderRadius: '6px', color: '#2D5016', cursor: 'pointer', fontWeight: '500' }}>ডিফল্ট করুন</button>
                )}
                <button onClick={() => handleDelete(addr._id)} style={{ fontSize: '12px', padding: '5px 12px', backgroundColor: 'transparent', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '6px', color: '#dc2626', cursor: 'pointer', fontWeight: '500' }}>মুছুন</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
