'use client'

import { useState } from 'react'
import Link from 'next/link'

const inputBase = {
  width: '100%', boxSizing: 'border-box',
  padding: '12px 14px', borderRadius: '10px',
  border: '1.5px solid rgba(44,35,22,0.2)',
  backgroundColor: '#fff', color: '#2C2316',
  fontSize: '15px', outline: 'none',
  transition: 'border-color 0.2s',
}

export default function SignupPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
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
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    })
    const data = await res.json()
    setLoading(false)

    if (!res.ok) {
      setError(data.error || 'সমস্যা হয়েছে, আবার চেষ্টা করুন।')
    } else {
      setSuccess(true)
    }
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FAF7F0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px 16px' }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ color: '#2D5016', fontSize: '28px', fontWeight: '700', margin: '0 0 8px' }}>শিকড় বাকড়</h1>
          <p style={{ color: '#9e8f7a', margin: 0, fontSize: '14px' }}>নতুন অ্যাকাউন্ট তৈরি করুন</p>
        </div>

        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '32px', boxShadow: '0 4px 24px rgba(44,35,22,0.08)', border: '1px solid rgba(44,35,22,0.06)' }}>
          {success ? (
            <div style={{ textAlign: 'center' }}>
              <svg width="48" height="48" fill="none" stroke="#16a34a" strokeWidth="2" viewBox="0 0 24 24" style={{ margin: '0 auto 16px', display: 'block' }}>
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.1A16 16 0 0 0 14 16.09l.96-.88a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <h2 style={{ color: '#2D5016', margin: '0 0 8px', fontSize: '20px' }}>ইমেইল চেক করুন</h2>
              <p style={{ color: '#9e8f7a', fontSize: '14px', margin: '0 0 20px', lineHeight: '1.6' }}>
                আপনার ইমেইলে একটি যাচাইকরণ লিংক পাঠানো হয়েছে। লিংকে ক্লিক করে অ্যাকাউন্ট সক্রিয় করুন।
              </p>
              <Link href="/login" style={{ color: '#C4813A', fontWeight: '600', textDecoration: 'none' }}>
                লগইন করুন
              </Link>
            </div>
          ) : (
            <>
              {error && (
                <div style={{ marginBottom: '20px', padding: '12px 16px', backgroundColor: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '8px', color: '#dc2626', fontSize: '14px' }}>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#2C2316', marginBottom: '6px' }}>আপনার নাম</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="পূর্ণ নাম" required style={inputBase} onFocus={e => e.target.style.borderColor = '#2D5016'} onBlur={e => e.target.style.borderColor = 'rgba(44,35,22,0.2)'} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#2C2316', marginBottom: '6px' }}>ইমেইল</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="yourname@example.com" required style={inputBase} onFocus={e => e.target.style.borderColor = '#2D5016'} onBlur={e => e.target.style.borderColor = 'rgba(44,35,22,0.2)'} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#2C2316', marginBottom: '6px' }}>পাসওয়ার্ড</label>
                  <div style={{ position: 'relative' }}>
                    <input type={show ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="কমপক্ষে ৬ অক্ষর" required style={{ ...inputBase, paddingRight: '44px' }} onFocus={e => e.target.style.borderColor = '#2D5016'} onBlur={e => e.target.style.borderColor = 'rgba(44,35,22,0.2)'} />
                    <button type="button" onClick={() => setShow(v => !v)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9e8f7a' }}>
                      {show ? <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg> : <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>}
                    </button>
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#2C2316', marginBottom: '6px' }}>পাসওয়ার্ড নিশ্চিত করুন</label>
                  <input type={show ? 'text' : 'password'} value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="পাসওয়ার্ড আবার লিখুন" required style={inputBase} onFocus={e => e.target.style.borderColor = '#2D5016'} onBlur={e => e.target.style.borderColor = 'rgba(44,35,22,0.2)'} />
                </div>

                <button type="submit" disabled={loading} style={{ padding: '13px', backgroundColor: '#2D5016', color: '#FAF7F0', border: 'none', borderRadius: '10px', fontWeight: '600', fontSize: '15px', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1, transition: 'opacity 0.2s' }}>
                  {loading ? 'তৈরি হচ্ছে...' : 'অ্যাকাউন্ট তৈরি করুন'}
                </button>
              </form>

              <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#9e8f7a' }}>
                ইতিমধ্যে অ্যাকাউন্ট আছে?{' '}
                <Link href="/login" style={{ color: '#C4813A', fontWeight: '600', textDecoration: 'none' }}>লগইন করুন</Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
