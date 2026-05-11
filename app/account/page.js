'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'

const field = {
  width: '100%', boxSizing: 'border-box',
  padding: '12px 16px', borderRadius: '10px',
  border: '1.5px solid rgba(44,35,22,0.15)',
  backgroundColor: '#fdfaf6', color: '#2C2316',
  fontSize: '14px', outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
  fontFamily: 'inherit',
}

const fieldReadOnly = {
  ...field,
  backgroundColor: '#f5f0e8',
  color: '#9e8f7a',
  cursor: 'not-allowed',
}

function SectionCard({ icon, title, children }) {
  return (
    <div
      className="rounded-2xl overflow-hidden mb-4"
      style={{ backgroundColor: '#fff', boxShadow: '0 2px 16px rgba(44,35,22,0.07)', border: '1px solid rgba(44,35,22,0.06)' }}
    >
      <div
        className="flex items-center gap-2.5 px-4 sm:px-6 py-4"
        style={{ borderBottom: '1px solid rgba(44,35,22,0.06)', backgroundColor: '#fdfaf6' }}
      >
        <span
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: 'rgba(45,80,22,0.1)', color: '#2D5016' }}
        >
          {icon}
        </span>
        <h2 className="m-0 text-sm sm:text-base font-bold" style={{ color: '#2C2316' }}>{title}</h2>
      </div>
      <div className="p-4 sm:p-6">
        {children}
      </div>
    </div>
  )
}

function Label({ children }) {
  return (
    <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#6b5c48', marginBottom: '7px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
      {children}
    </label>
  )
}

function Toast({ msg }) {
  if (!msg) return null
  const ok = msg.type === 'success'
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '10px',
      padding: '12px 16px', borderRadius: '10px', fontSize: '14px', marginBottom: '20px',
      backgroundColor: ok ? 'rgba(45,80,22,0.08)' : 'rgba(220,38,38,0.06)',
      border: `1.5px solid ${ok ? 'rgba(45,80,22,0.2)' : 'rgba(220,38,38,0.15)'}`,
      color: ok ? '#2D5016' : '#dc2626',
    }}>
      {ok
        ? <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>
        : <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      }
      {msg.text}
    </div>
  )
}

export default function AccountPage() {
  const { data: session, update: updateSession } = useSession()
  const [name, setName] = useState('')
  const [savingProfile, setSavingProfile] = useState(false)
  const [profileMsg, setProfileMsg] = useState(null)
  const [currentPwd, setCurrentPwd] = useState('')
  const [newPwd, setNewPwd] = useState('')
  const [savingPwd, setSavingPwd] = useState(false)
  const [pwdMsg, setPwdMsg] = useState(null)

  useEffect(() => {
    if (session?.user?.name) setName(session.user.name)
  }, [session])

  const flash = (setter, type, text) => {
    setter({ type, text })
    setTimeout(() => setter(null), 4000)
  }

  const handleProfileSave = async (e) => {
    e.preventDefault()
    setSavingProfile(true)
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      })
      if (res.ok) { flash(setProfileMsg, 'success', 'প্রোফাইল সফলভাবে আপডেট হয়েছে।'); await updateSession({ name }) }
      else { const d = await res.json(); flash(setProfileMsg, 'error', d.error || 'কিছু একটা সমস্যা হয়েছে।') }
    } catch { flash(setProfileMsg, 'error', 'সংযোগ সমস্যা। আবার চেষ্টা করুন।') }
    setSavingProfile(false)
  }

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    if (newPwd.length < 6) { flash(setPwdMsg, 'error', 'নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।'); return }
    setSavingPwd(true)
    try {
      const res = await fetch('/api/user/password', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword: currentPwd, newPassword: newPwd }),
      })
      const d = await res.json()
      if (res.ok) { flash(setPwdMsg, 'success', 'পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে।'); setCurrentPwd(''); setNewPwd('') }
      else flash(setPwdMsg, 'error', d.error || 'কিছু একটা সমস্যা হয়েছে।')
    } catch { flash(setPwdMsg, 'error', 'সংযোগ সমস্যা। আবার চেষ্টা করুন।') }
    setSavingPwd(false)
  }

  const onFocus = e => { e.target.style.borderColor = '#2D5016'; e.target.style.boxShadow = '0 0 0 3px rgba(45,80,22,0.08)' }
  const onBlur  = e => { e.target.style.borderColor = 'rgba(44,35,22,0.15)'; e.target.style.boxShadow = 'none' }

  return (
    <div>
      <SectionCard
        icon={
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        }
        title="ব্যক্তিগত তথ্য"
      >
        <Toast msg={profileMsg} />
        <form onSubmit={handleProfileSave} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div>
            <Label>নাম</Label>
            <input value={name} onChange={e => setName(e.target.value)} required style={field} onFocus={onFocus} onBlur={onBlur} placeholder="আপনার পূর্ণ নাম" />
          </div>
          <div>
            <Label>ইমেইল</Label>
            <div style={{ position: 'relative' }}>
              <input value={session?.user?.email || ''} readOnly style={fieldReadOnly} />
              <span style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9e8f7a' }}>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </span>
            </div>
            <p style={{ margin: '6px 0 0', fontSize: '12px', color: '#9e8f7a' }}>ইমেইল পরিবর্তন করা যাবে না।</p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingTop: '4px', flexWrap: 'wrap' }}>
            <button
              type="submit"
              disabled={savingProfile}
              style={{
                padding: '11px 28px', borderRadius: '10px', border: 'none',
                backgroundColor: savingProfile ? 'rgba(45,80,22,0.6)' : '#2D5016',
                color: '#FAF7F0', fontWeight: '600', fontSize: '14px',
                cursor: savingProfile ? 'not-allowed' : 'pointer',
                transition: 'background-color 0.2s, opacity 0.2s',
                display: 'flex', alignItems: 'center', gap: '8px',
              }}
            >
              {savingProfile
                ? <><svg width="14" height="14" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ animation: 'spin 0.8s linear infinite' }}><circle cx="12" cy="12" r="9" fill="none" strokeOpacity="0.3"/><path d="M12 3a9 9 0 0 1 9 9" fill="none"/></svg>সেভ হচ্ছে...</>
                : 'পরিবর্তন সেভ করুন'}
            </button>
            {session?.user?.role === 'admin' && (
              <span style={{ fontSize: '12px', padding: '6px 12px', backgroundColor: 'rgba(196,129,58,0.12)', color: '#C4813A', borderRadius: '8px', fontWeight: '600', border: '1px solid rgba(196,129,58,0.2)' }}>
                Admin
              </span>
            )}
          </div>
        </form>
      </SectionCard>

      {!session?.user?.image && (
        <SectionCard
          icon={
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
          }
          title="পাসওয়ার্ড পরিবর্তন"
        >
          <Toast msg={pwdMsg} />
          <form onSubmit={handlePasswordChange} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div>
              <Label>বর্তমান পাসওয়ার্ড</Label>
              <input type="password" value={currentPwd} onChange={e => setCurrentPwd(e.target.value)} required style={field} onFocus={onFocus} onBlur={onBlur} placeholder="••••••••" />
            </div>
            <div>
              <Label>নতুন পাসওয়ার্ড</Label>
              <input type="password" value={newPwd} onChange={e => setNewPwd(e.target.value)} required style={field} onFocus={onFocus} onBlur={onBlur} placeholder="কমপক্ষে ৬ অক্ষর" />
              {newPwd.length > 0 && (
                <div style={{ marginTop: '8px', display: 'flex', gap: '4px' }}>
                  {[1,2,3,4].map(i => (
                    <div key={i} style={{
                      flex: 1, height: '3px', borderRadius: '2px',
                      backgroundColor: newPwd.length >= i * 2
                        ? newPwd.length < 4 ? '#dc2626' : newPwd.length < 8 ? '#f59e0b' : '#2D5016'
                        : 'rgba(44,35,22,0.1)',
                      transition: 'background-color 0.2s',
                    }} />
                  ))}
                </div>
              )}
            </div>
            <div style={{ paddingTop: '4px' }}>
              <button
                type="submit"
                disabled={savingPwd}
                style={{
                  padding: '11px 28px', borderRadius: '10px', border: 'none',
                  backgroundColor: savingPwd ? 'rgba(196,129,58,0.6)' : '#C4813A',
                  color: '#FAF7F0', fontWeight: '600', fontSize: '14px',
                  cursor: savingPwd ? 'not-allowed' : 'pointer',
                  transition: 'background-color 0.2s',
                  display: 'flex', alignItems: 'center', gap: '8px',
                }}
              >
                {savingPwd
                  ? <><svg width="14" height="14" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ animation: 'spin 0.8s linear infinite' }}><circle cx="12" cy="12" r="9" fill="none" strokeOpacity="0.3"/><path d="M12 3a9 9 0 0 1 9 9" fill="none"/></svg>পরিবর্তন হচ্ছে...</>
                  : 'পাসওয়ার্ড পরিবর্তন করুন'}
              </button>
            </div>
          </form>
        </SectionCard>
      )}

      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  )
}
