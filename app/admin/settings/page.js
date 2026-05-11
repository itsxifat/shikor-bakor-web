'use client'

import { useState, useEffect } from 'react'

const inputStyle = {
  backgroundColor: '#1c1c1e',
  border: '1.5px solid #3f3f46',
  color: '#e4e4e7',
}
const focusStyle = { borderColor: '#C4813A' }
const blurStyle = { borderColor: '#3f3f46' }

const sectionStyle = {
  backgroundColor: '#111113',
  border: '1px solid #27272a',
  borderRadius: '1rem',
  padding: '1.5rem',
}

function Spinner() {
  return (
    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
    </svg>
  )
}

export default function SettingsPage() {
  const [settings, setSettings] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [backing, setBacking] = useState(false)
  const [testingEmail, setTestingEmail] = useState(false)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('sb-admin-token')
    fetch('/api/admin/settings', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(data => { setSettings(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const set = (path, value) => {
    setSettings(prev => {
      const parts = path.split('.')
      if (parts.length === 1) return { ...prev, [path]: value }
      if (parts.length === 2) return { ...prev, [parts[0]]: { ...(prev[parts[0]] || {}), [parts[1]]: value } }
      return prev
    })
  }

  const flash = (type, text) => {
    setMessage({ type, text })
    setTimeout(() => setMessage(null), 5000)
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const token = localStorage.getItem('sb-admin-token')
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          uploadMode: settings.uploadMode,
          cloudinary: settings.cloudinary,
          email: settings.email,
          steadfast: settings.steadfast,
        }),
      })
      res.ok ? flash('success', 'Settings saved.') : flash('error', 'Failed to save settings.')
    } catch {
      flash('error', 'Connection error.')
    }
    setSaving(false)
  }

  const handleBackup = async () => {
    setBacking(true)
    try {
      const token = localStorage.getItem('sb-admin-token')
      const res = await fetch('/api/admin/backup', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      if (res.ok) {
        flash('success', `Backup complete — ${data.uploaded} image(s) uploaded to Cloudinary${data.errors ? `, ${data.errors} failed` : ''}.`)
      } else {
        flash('error', data.error || 'Backup failed.')
      }
    } catch {
      flash('error', 'Connection error.')
    }
    setBacking(false)
  }

  const handleTestEmail = async () => {
    const to = settings?.email?.user
    if (!to) { flash('error', 'Email user (from address) is required to send a test.'); return }
    setTestingEmail(true)
    try {
      const token = localStorage.getItem('sb-admin-token')
      const res = await fetch('/api/admin/settings/test-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ to }),
      })
      const d = await res.json()
      if (res.ok) flash('success', d.message || 'Test email sent.')
      else flash('error', d.error || 'Failed.')
    } catch {
      flash('error', 'Connection error.')
    }
    setTestingEmail(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#C4813A', borderTopColor: 'transparent' }} />
      </div>
    )
  }

  const cloudinaryConfigured = settings?.cloudinary?.cloudName && settings?.cloudinary?.apiKey && settings?.cloudinary?.apiSecret

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-white">Settings</h1>
        <p className="text-sm mt-0.5" style={{ color: '#71717a' }}>Configure storage, email, and integrations</p>
      </div>

      {message && (
        <div
          className="mb-5 rounded-xl px-4 py-3 text-sm"
          style={{
            backgroundColor: message.type === 'success' ? 'rgba(74,222,128,0.1)' : 'rgba(248,113,113,0.1)',
            border: `1px solid ${message.type === 'success' ? 'rgba(74,222,128,0.3)' : 'rgba(248,113,113,0.3)'}`,
            color: message.type === 'success' ? '#4ade80' : '#f87171',
          }}
        >
          {message.text}
        </div>
      )}

      <div className="space-y-4">
        {/* Upload mode toggle */}
        <section style={sectionStyle}>
          <h2 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: '#71717a' }}>Image Storage Mode</h2>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {[
              { value: 'local', icon: '🖥️', title: 'Local (VPS)', desc: 'Saved to /uploads/ on your server' },
              { value: 'cloudinary', icon: '☁️', title: 'Cloudinary', desc: 'CDN — works on Vercel, Railway, etc.' },
            ].map(opt => {
              const active = settings?.uploadMode === opt.value
              return (
                <button key={opt.value} type="button" onClick={() => set('uploadMode', opt.value)} className="flex flex-col items-start gap-1 p-4 rounded-xl text-left transition-all" style={active ? { backgroundColor: 'rgba(196,129,58,0.12)', border: '1.5px solid #C4813A' } : { backgroundColor: '#1c1c1e', border: '1.5px solid #3f3f46' }}>
                  <span className="text-lg">{opt.icon}</span>
                  <span className="text-sm font-semibold" style={{ color: active ? '#C4813A' : '#e4e4e7' }}>{opt.title}</span>
                  <span className="text-xs leading-relaxed" style={{ color: '#71717a' }}>{opt.desc}</span>
                </button>
              )
            })}
          </div>
        </section>

        {/* Cloudinary */}
        <section style={sectionStyle}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#71717a' }}>Cloudinary Credentials</h2>
            {cloudinaryConfigured ? (
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(74,222,128,0.1)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.2)' }}>Configured</span>
            ) : (
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: '#27272a', color: '#52525b' }}>Not configured</span>
            )}
          </div>
          <div className="space-y-3">
            {[
              { key: 'cloudName', label: 'Cloud Name', placeholder: 'my-cloud-name', type: 'text' },
              { key: 'apiKey',    label: 'API Key',    placeholder: '123456789012345', type: 'text' },
              { key: 'apiSecret', label: 'API Secret', placeholder: '••••••••••••••••••••••••', type: 'password' },
              { key: 'folder',    label: 'Upload Folder', placeholder: 'shikor-bakor', type: 'text' },
            ].map(({ key, label, placeholder, type }) => (
              <div key={key}>
                <label className="block text-xs font-medium mb-1.5" style={{ color: '#71717a' }}>{label}</label>
                <input type={type} value={settings?.cloudinary?.[key] || ''} onChange={e => set(`cloudinary.${key}`, e.target.value)} placeholder={placeholder} className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all font-mono" style={inputStyle} onFocus={e => Object.assign(e.target.style, focusStyle)} onBlur={e => Object.assign(e.target.style, blurStyle)} />
              </div>
            ))}
          </div>
        </section>

        {/* Backup */}
        <section style={sectionStyle}>
          <h2 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#71717a' }}>Backup to Cloudinary</h2>
          <p className="text-xs mb-4 leading-relaxed" style={{ color: '#52525b' }}>Uploads all locally stored images to Cloudinary and updates product records.</p>
          <button type="button" onClick={handleBackup} disabled={backing || !cloudinaryConfigured} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80 disabled:opacity-40 disabled:cursor-not-allowed" style={{ backgroundColor: '#2D5016', color: '#FAF7F0' }}>
            {backing ? <Spinner /> : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>
            )}
            {backing ? 'Backing up…' : 'Backup Local Images to Cloudinary'}
          </button>
        </section>

        {/* Email Settings */}
        <section style={sectionStyle}>
          <h2 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: '#71717a' }}>Email Settings</h2>

          {/* Provider toggle */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            {[{ value: 'gmail', label: 'Gmail App Password' }, { value: 'smtp', label: 'Custom SMTP' }].map(opt => {
              const active = (settings?.email?.provider || 'gmail') === opt.value
              return (
                <button key={opt.value} type="button" onClick={() => set('email.provider', opt.value)} className="p-3 rounded-xl text-sm font-semibold transition-all" style={active ? { backgroundColor: 'rgba(196,129,58,0.12)', border: '1.5px solid #C4813A', color: '#C4813A' } : { backgroundColor: '#1c1c1e', border: '1.5px solid #3f3f46', color: '#a1a1aa' }}>
                  {opt.label}
                </button>
              )
            })}
          </div>

          <div className="space-y-3">
            {(settings?.email?.provider || 'gmail') === 'smtp' && (
              <>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: '#71717a' }}>SMTP Host</label>
                  <input type="text" value={settings?.email?.host || ''} onChange={e => set('email.host', e.target.value)} placeholder="smtp.example.com" className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all font-mono" style={inputStyle} onFocus={e => Object.assign(e.target.style, focusStyle)} onBlur={e => Object.assign(e.target.style, blurStyle)} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: '#71717a' }}>Port</label>
                    <input type="number" value={settings?.email?.port || 587} onChange={e => set('email.port', Number(e.target.value))} className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all font-mono" style={inputStyle} onFocus={e => Object.assign(e.target.style, focusStyle)} onBlur={e => Object.assign(e.target.style, blurStyle)} />
                  </div>
                  <div className="flex items-center gap-3 pt-5">
                    <button type="button" onClick={() => set('email.secure', !settings?.email?.secure)} className="relative w-11 h-6 rounded-full transition-colors" style={{ backgroundColor: settings?.email?.secure ? '#C4813A' : '#27272a' }}>
                      <span className="absolute top-1 w-4 h-4 rounded-full bg-white transition-transform" style={{ left: settings?.email?.secure ? '24px' : '4px' }} />
                    </button>
                    <span className="text-xs" style={{ color: '#71717a' }}>SSL/TLS</span>
                  </div>
                </div>
              </>
            )}

            {[
              { key: 'user', label: 'Email Address', placeholder: 'you@gmail.com', type: 'email' },
              { key: 'password', label: (settings?.email?.provider || 'gmail') === 'gmail' ? 'App Password' : 'Password', placeholder: '••••••••••••', type: 'password' },
              { key: 'fromName', label: 'From Name', placeholder: 'শিকড় বাকড়', type: 'text' },
              { key: 'fromEmail', label: 'From Email (optional)', placeholder: 'noreply@yourdomain.com', type: 'email' },
            ].map(({ key, label, placeholder, type }) => (
              <div key={key}>
                <label className="block text-xs font-medium mb-1.5" style={{ color: '#71717a' }}>{label}</label>
                <input type={type} value={settings?.email?.[key] || ''} onChange={e => set(`email.${key}`, e.target.value)} placeholder={placeholder} className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all font-mono" style={inputStyle} onFocus={e => Object.assign(e.target.style, focusStyle)} onBlur={e => Object.assign(e.target.style, blurStyle)} />
              </div>
            ))}
          </div>

          <button type="button" onClick={handleTestEmail} disabled={testingEmail} className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80 disabled:opacity-50" style={{ backgroundColor: '#27272a', color: '#e4e4e7' }}>
            {testingEmail ? <Spinner /> : null}
            {testingEmail ? 'Sending…' : 'Send Test Email'}
          </button>
        </section>

        {/* Steadfast Settings */}
        <section style={sectionStyle}>
          <h2 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: '#71717a' }}>Steadfast Courier</h2>
          <div className="space-y-3">
            {[
              { key: 'apiKey', label: 'API Key', placeholder: '••••••••••••' },
              { key: 'secretKey', label: 'Secret Key', placeholder: '••••••••••••' },
            ].map(({ key, label, placeholder }) => (
              <div key={key}>
                <label className="block text-xs font-medium mb-1.5" style={{ color: '#71717a' }}>{label}</label>
                <input type="password" value={settings?.steadfast?.[key] || ''} onChange={e => set(`steadfast.${key}`, e.target.value)} placeholder={placeholder} className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all font-mono" style={inputStyle} onFocus={e => Object.assign(e.target.style, focusStyle)} onBlur={e => Object.assign(e.target.style, blurStyle)} />
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs" style={{ color: '#52525b' }}>Find these in your Steadfast portal → API Credentials.</p>
        </section>

        {/* Save */}
        <div className="flex pt-2 pb-4">
          <button type="button" onClick={handleSave} disabled={saving} className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-80 disabled:opacity-50" style={{ backgroundColor: '#C4813A' }}>
            {saving ? <Spinner /> : null}
            {saving ? 'Saving…' : 'Save Settings'}
          </button>
        </div>
      </div>
    </div>
  )
}
