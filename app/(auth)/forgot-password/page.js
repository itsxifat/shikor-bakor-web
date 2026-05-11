'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (res.ok) { setSent(true) }
      else { const d = await res.json(); setError(d.error || 'সমস্যা হয়েছে।') }
    } catch { setError('সংযোগ সমস্যা।') }
    setLoading(false)
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FAF7F0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px 16px' }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ color: '#2D5016', fontSize: '28px', fontWeight: '700', margin: '0 0 8px' }}>পাসওয়ার্ড ভুলে গেছেন?</h1>
          <p style={{ color: '#9e8f7a', margin: 0, fontSize: '14px' }}>ইমেইলে রিসেট লিংক পাঠানো হবে</p>
        </div>
        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '32px', boxShadow: '0 4px 24px rgba(44,35,22,0.08)', border: '1px solid rgba(44,35,22,0.06)' }}>
          {sent ? (
            <div style={{ textAlign: 'center' }}>
              <p style={{ color: '#2D5016', fontWeight: '600', fontSize: '16px', margin: '0 0 8px' }}>রিসেট লিংক পাঠানো হয়েছে</p>
              <p style={{ color: '#9e8f7a', fontSize: '14px', margin: '0 0 20px', lineHeight: '1.6' }}>
                যদি এই ইমেইলে কোনো অ্যাকাউন্ট থাকে, তাহলে একটি রিসেট লিংক পাঠানো হয়েছে। ইনবক্স চেক করুন।
              </p>
              <Link href="/login" style={{ color: '#C4813A', fontWeight: '600', textDecoration: 'none' }}>লগইনে ফিরুন</Link>
            </div>
          ) : (
            <>
              {error && <div style={{ marginBottom: '16px', padding: '12px 16px', backgroundColor: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '8px', color: '#dc2626', fontSize: '14px' }}>{error}</div>}
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#2C2316', marginBottom: '6px' }}>ইমেইল ঠিকানা</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="yourname@example.com" required style={{ width: '100%', boxSizing: 'border-box', padding: '12px 14px', borderRadius: '10px', border: '1.5px solid rgba(44,35,22,0.2)', backgroundColor: '#fff', color: '#2C2316', fontSize: '15px', outline: 'none', transition: 'border-color 0.2s' }} onFocus={e => e.target.style.borderColor = '#2D5016'} onBlur={e => e.target.style.borderColor = 'rgba(44,35,22,0.2)'} />
                </div>
                <button type="submit" disabled={loading} style={{ padding: '13px', backgroundColor: '#2D5016', color: '#FAF7F0', border: 'none', borderRadius: '10px', fontWeight: '600', fontSize: '15px', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}>
                  {loading ? 'পাঠানো হচ্ছে...' : 'রিসেট লিংক পাঠান'}
                </button>
              </form>
              <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#9e8f7a' }}>
                <Link href="/login" style={{ color: '#C4813A', fontWeight: '600', textDecoration: 'none' }}>লগইনে ফিরুন</Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
