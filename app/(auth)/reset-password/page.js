'use client'

import { useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'

const inputStyle = { width: '100%', boxSizing: 'border-box', padding: '12px 14px', borderRadius: '10px', border: '1.5px solid rgba(44,35,22,0.2)', backgroundColor: '#fff', color: '#2C2316', fontSize: '15px', outline: 'none', transition: 'border-color 0.2s' }

function ResetForm() {
  const params = useSearchParams()
  const router = useRouter()
  const token = params.get('token')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (password !== confirm) { setError('পাসওয়ার্ড মেলেনি।'); return }
    if (password.length < 6) { setError('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।'); return }
    setLoading(true)
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      })
      const d = await res.json()
      if (res.ok) { setSuccess(true); setTimeout(() => router.push('/login'), 2000) }
      else setError(d.error || 'সমস্যা হয়েছে।')
    } catch { setError('সংযোগ সমস্যা।') }
    setLoading(false)
  }

  if (!token) {
    return <div style={{ textAlign: 'center', color: '#dc2626', padding: '32px' }}>অবৈধ রিসেট লিংক। <Link href="/forgot-password" style={{ color: '#C4813A' }}>নতুন লিংক পান</Link></div>
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FAF7F0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px 16px' }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ color: '#2D5016', fontSize: '28px', fontWeight: '700', margin: '0 0 8px' }}>নতুন পাসওয়ার্ড সেট করুন</h1>
        </div>
        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '32px', boxShadow: '0 4px 24px rgba(44,35,22,0.08)', border: '1px solid rgba(44,35,22,0.06)' }}>
          {success ? (
            <div style={{ textAlign: 'center' }}>
              <p style={{ color: '#16a34a', fontWeight: '600', fontSize: '16px', margin: '0 0 8px' }}>পাসওয়ার্ড পরিবর্তন সফল!</p>
              <p style={{ color: '#9e8f7a', fontSize: '14px' }}>লগইন পাতায় পাঠানো হচ্ছে...</p>
            </div>
          ) : (
            <>
              {error && <div style={{ marginBottom: '16px', padding: '12px 16px', backgroundColor: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '8px', color: '#dc2626', fontSize: '14px' }}>{error}</div>}
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#2C2316', marginBottom: '6px' }}>নতুন পাসওয়ার্ড</label>
                  <div style={{ position: 'relative' }}>
                    <input type={show ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="কমপক্ষে ৬ অক্ষর" required style={{ ...inputStyle, paddingRight: '44px' }} onFocus={e => e.target.style.borderColor = '#2D5016'} onBlur={e => e.target.style.borderColor = 'rgba(44,35,22,0.2)'} />
                    <button type="button" onClick={() => setShow(v => !v)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9e8f7a' }}>
                      {show ? <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg> : <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>}
                    </button>
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#2C2316', marginBottom: '6px' }}>পাসওয়ার্ড নিশ্চিত করুন</label>
                  <input type={show ? 'text' : 'password'} value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="পাসওয়ার্ড আবার লিখুন" required style={inputStyle} onFocus={e => e.target.style.borderColor = '#2D5016'} onBlur={e => e.target.style.borderColor = 'rgba(44,35,22,0.2)'} />
                </div>
                <button type="submit" disabled={loading} style={{ padding: '13px', backgroundColor: '#2D5016', color: '#FAF7F0', border: 'none', borderRadius: '10px', fontWeight: '600', fontSize: '15px', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}>
                  {loading ? 'সেভ হচ্ছে...' : 'পাসওয়ার্ড পরিবর্তন করুন'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ResetPasswordPage() {
  return <Suspense><ResetForm /></Suspense>
}
