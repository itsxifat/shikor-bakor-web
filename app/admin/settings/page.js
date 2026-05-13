'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

// ─── shared primitives ────────────────────────────────────────────────────────
const inp = 'w-full px-3.5 py-2.5 rounded-xl text-sm outline-none transition-all font-mono'
const inpStyle = { backgroundColor: '#0d0d10', border: '1.5px solid #27272a', color: '#e4e4e7' }
const onFocus = e => (e.target.style.borderColor = '#C4813A')
const onBlur  = e => (e.target.style.borderColor = '#27272a')

function Spinner() {
  return (
    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
    </svg>
  )
}

function Field({ label, hint, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold mb-1.5" style={{ color: '#71717a' }}>{label}</label>
      {children}
      {hint && <p className="mt-1 text-xs" style={{ color: '#3f3f46' }}>{hint}</p>}
    </div>
  )
}

function SectionCard({ title, icon, accent = '#C4813A', children, action }) {
  return (
    <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}>
      <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid #1c1c1e' }}>
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${accent}18` }}>
            <svg className="w-3.5 h-3.5" fill="none" stroke={accent} strokeWidth="2" viewBox="0 0 24 24">{icon}</svg>
          </div>
          <h2 className="text-sm font-semibold text-white">{title}</h2>
        </div>
        {action}
      </div>
      <div className="p-6">{children}</div>
    </div>
  )
}

function NavItem({ id, label, icon, active, onClick }) {
  return (
    <button
      onClick={() => onClick(id)}
      className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all text-left"
      style={active
        ? { backgroundColor: 'rgba(196,129,58,0.12)', color: '#C4813A' }
        : { color: '#71717a', backgroundColor: 'transparent' }}
      onMouseEnter={e => { if (!active) { e.currentTarget.style.backgroundColor = '#1c1c1e'; e.currentTarget.style.color = '#e4e4e7' } }}
      onMouseLeave={e => { if (!active) { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#71717a' } }}
    >
      <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">{icon}</svg>
      {label}
    </button>
  )
}

// ─── sections ─────────────────────────────────────────────────────────────────

function StorageSection({ settings, set, flash, token }) {
  const [backing, setBacking] = useState(false)
  const cloudinaryConfigured = settings?.cloudinary?.cloudName && settings?.cloudinary?.apiKey && settings?.cloudinary?.apiSecret

  const handleBackup = async () => {
    setBacking(true)
    try {
      const res = await fetch('/api/admin/backup', { method: 'POST', headers: { Authorization: `Bearer ${token}` } })
      const d = await res.json()
      if (res.ok) flash('success', `Backup complete — ${d.uploaded} image(s) uploaded${d.errors ? `, ${d.errors} failed` : ''}.`)
      else flash('error', d.error || 'Backup failed.')
    } catch { flash('error', 'Connection error.') }
    setBacking(false)
  }

  const storageIcon = <><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></>
  const cloudIcon   = <><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></>

  return (
    <div className="space-y-4">
      <SectionCard
        title="Image Storage"
        accent="#C4813A"
        icon={<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></>}
      >
        <div className="grid grid-cols-2 gap-3 mb-2">
          {[
            { value: 'local',     title: 'Local Storage',  desc: 'Saved to /uploads/ on your server', icon: storageIcon },
            { value: 'cloudinary', title: 'Cloudinary CDN', desc: 'Works on Vercel, Railway, etc.',    icon: cloudIcon   },
          ].map(opt => {
            const active = settings?.uploadMode === opt.value
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => set('uploadMode', opt.value)}
                className="flex flex-col items-start gap-2 p-4 rounded-xl text-left transition-all"
                style={active ? { backgroundColor: 'rgba(196,129,58,0.08)', border: '1.5px solid #C4813A' } : { backgroundColor: '#0d0d10', border: '1.5px solid #27272a' }}
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: active ? 'rgba(196,129,58,0.15)' : '#1c1c1e' }}>
                  <svg className="w-4 h-4" fill="none" stroke={active ? '#C4813A' : '#52525b'} strokeWidth="2" viewBox="0 0 24 24">{opt.icon}</svg>
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: active ? '#C4813A' : '#e4e4e7' }}>{opt.title}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#52525b' }}>{opt.desc}</p>
                </div>
              </button>
            )
          })}
        </div>
      </SectionCard>

      <SectionCard
        title="Cloudinary Credentials"
        accent="#3b82f6"
        icon={<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>}
        action={cloudinaryConfigured
          ? <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: 'rgba(74,222,128,0.1)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.2)' }}>Configured</span>
          : <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: '#1c1c1e', color: '#52525b', border: '1px solid #27272a' }}>Not set</span>
        }
      >
        <div className="grid grid-cols-2 gap-4">
          {[
            { key: 'cloudName', label: 'Cloud Name',   placeholder: 'my-cloud',   type: 'text'     },
            { key: 'apiKey',    label: 'API Key',       placeholder: '12345…',     type: 'text'     },
            { key: 'apiSecret', label: 'API Secret',    placeholder: '••••••••',   type: 'password' },
            { key: 'folder',    label: 'Upload Folder', placeholder: 'shikor-bakor', type: 'text'   },
          ].map(({ key, label, placeholder, type }) => (
            <Field key={key} label={label}>
              <input type={type} value={settings?.cloudinary?.[key] || ''} onChange={e => set(`cloudinary.${key}`, e.target.value)} placeholder={placeholder} className={inp} style={inpStyle} onFocus={onFocus} onBlur={onBlur} />
            </Field>
          ))}
        </div>

        <div className="mt-5 pt-5" style={{ borderTop: '1px solid #1c1c1e' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white">Backup Local Images</p>
              <p className="text-xs mt-0.5" style={{ color: '#52525b' }}>Upload all local images to Cloudinary and update product records.</p>
            </div>
            <button
              type="button"
              onClick={handleBackup}
              disabled={backing || !cloudinaryConfigured}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80 disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0 ml-4"
              style={{ backgroundColor: '#2D5016', color: '#FAF7F0' }}
            >
              {backing ? <Spinner /> : <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>}
              {backing ? 'Uploading…' : 'Run Backup'}
            </button>
          </div>
        </div>
      </SectionCard>
    </div>
  )
}

function EmailSection({ settings, set, flash, token }) {
  const [testing, setTesting] = useState(false)
  const isGmail = (settings?.email?.provider || 'gmail') === 'gmail'

  const handleTest = async () => {
    const to = settings?.email?.user
    if (!to) { flash('error', 'Set an email address first.'); return }
    setTesting(true)
    try {
      const res = await fetch('/api/admin/settings/test-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ to }),
      })
      const d = await res.json()
      res.ok ? flash('success', d.message || 'Test email sent.') : flash('error', d.error || 'Failed.')
    } catch { flash('error', 'Connection error.') }
    setTesting(false)
  }

  return (
    <SectionCard
      title="Email Settings"
      accent="#8b5cf6"
      icon={<><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>}
    >
      {/* Provider */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {[
          { value: 'gmail', label: 'Gmail App Password', hint: 'For Google Workspace / personal Gmail' },
          { value: 'smtp',  label: 'Custom SMTP',         hint: 'Any SMTP provider (Mailgun, SES…)'    },
        ].map(opt => {
          const active = (settings?.email?.provider || 'gmail') === opt.value
          return (
            <button key={opt.value} type="button" onClick={() => set('email.provider', opt.value)}
              className="p-3.5 rounded-xl text-left transition-all"
              style={active ? { backgroundColor: 'rgba(139,92,246,0.08)', border: '1.5px solid #8b5cf6' } : { backgroundColor: '#0d0d10', border: '1.5px solid #27272a' }}
            >
              <p className="text-sm font-semibold" style={{ color: active ? '#a78bfa' : '#e4e4e7' }}>{opt.label}</p>
              <p className="text-xs mt-0.5" style={{ color: '#52525b' }}>{opt.hint}</p>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {!isGmail && (
          <>
            <Field label="SMTP Host">
              <input type="text" value={settings?.email?.host || ''} onChange={e => set('email.host', e.target.value)} placeholder="smtp.example.com" className={inp} style={inpStyle} onFocus={onFocus} onBlur={onBlur} />
            </Field>
            <div className="flex gap-3">
              <Field label="Port">
                <input type="number" value={settings?.email?.port || 587} onChange={e => set('email.port', Number(e.target.value))} className={inp} style={inpStyle} onFocus={onFocus} onBlur={onBlur} />
              </Field>
              <Field label="SSL/TLS">
                <div className="pt-1 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => set('email.secure', !settings?.email?.secure)}
                    className="relative w-11 h-6 rounded-full transition-colors flex-shrink-0"
                    style={{ backgroundColor: settings?.email?.secure ? '#8b5cf6' : '#27272a' }}
                  >
                    <span className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all" style={{ left: settings?.email?.secure ? '24px' : '4px' }} />
                  </button>
                  <span className="text-xs" style={{ color: '#71717a' }}>{settings?.email?.secure ? 'On' : 'Off'}</span>
                </div>
              </Field>
            </div>
          </>
        )}

        <Field label="Email Address">
          <input type="email" value={settings?.email?.user || ''} onChange={e => set('email.user', e.target.value)} placeholder="you@gmail.com" className={inp} style={inpStyle} onFocus={onFocus} onBlur={onBlur} />
        </Field>
        <Field label={isGmail ? 'App Password' : 'Password'}>
          <input type="password" value={settings?.email?.password || ''} onChange={e => set('email.password', e.target.value)} placeholder="••••••••••••" className={inp} style={inpStyle} onFocus={onFocus} onBlur={onBlur} />
        </Field>
        <Field label="From Name">
          <input type="text" value={settings?.email?.fromName || ''} onChange={e => set('email.fromName', e.target.value)} placeholder="শিকড় বাকড়" className={inp} style={inpStyle} onFocus={onFocus} onBlur={onBlur} />
        </Field>
        <Field label="From Email" hint="Optional — defaults to email address above">
          <input type="email" value={settings?.email?.fromEmail || ''} onChange={e => set('email.fromEmail', e.target.value)} placeholder="noreply@yourdomain.com" className={inp} style={inpStyle} onFocus={onFocus} onBlur={onBlur} />
        </Field>
      </div>

      <div className="mt-5 pt-5 flex items-center justify-between" style={{ borderTop: '1px solid #1c1c1e' }}>
        <p className="text-xs" style={{ color: '#52525b' }}>Sends a test email to the address above.</p>
        <button type="button" onClick={handleTest} disabled={testing}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80 disabled:opacity-50"
          style={{ backgroundColor: '#1c1c1e', color: '#e4e4e7', border: '1px solid #27272a' }}
        >
          {testing ? <Spinner /> : <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>}
          {testing ? 'Sending…' : 'Send Test'}
        </button>
      </div>
    </SectionCard>
  )
}

function CourierSection({ settings, set, token, flash }) {
  const [syncing, setSyncing]       = useState(false)
  const [syncLog, setSyncLog]       = useState(null)
  const [webhookUrl, setWebhookUrl] = useState('')
  const [copied, setCopied]         = useState(false)
  const [testing, setTesting]       = useState(false)
  const [testResult, setTestResult] = useState(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const secret = settings?.steadfast?.webhookSecret || ''
      const base   = window.location.origin
      setWebhookUrl(`${base}/api/webhooks/steadfast${secret ? `?secret=${secret}` : ''}`)
    }
  }, [settings?.steadfast?.webhookSecret])

  const generateSecret = () => {
    const secret = Array.from(crypto.getRandomValues(new Uint8Array(24)))
      .map(b => b.toString(16).padStart(2, '0')).join('')
    set('steadfast.webhookSecret', secret)
  }

  const copyUrl = () => {
    navigator.clipboard.writeText(webhookUrl).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const handleTestWebhook = async () => {
    setTesting(true)
    setTestResult(null)
    try {
      const res = await fetch('/api/admin/webhooks/test', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      })
      const d = await res.json()
      setTestResult(d)
    } catch (err) {
      setTestResult({ ok: false, error: err.message })
    }
    setTesting(false)
  }

  const handleSync = async () => {
    setSyncing(true)
    setSyncLog(null)
    try {
      const res = await fetch('/api/admin/orders/sync', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      })
      const d = await res.json()
      setSyncLog(d)
      if (res.ok) flash('success', `Sync complete — ${d.updated} order${d.updated !== 1 ? 's' : ''} updated.`)
      else flash('error', d.error || 'Sync failed.')
    } catch { flash('error', 'Connection error.') }
    setSyncing(false)
  }

  const configured = settings?.steadfast?.apiKey && settings?.steadfast?.secretKey
  const hasSecret  = !!settings?.steadfast?.webhookSecret

  return (
    <div className="space-y-4">
      {/* API Keys */}
      <SectionCard
        title="Steadfast API Credentials"
        accent="#2D5016"
        icon={<><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></>}
        action={configured
          ? <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: 'rgba(74,222,128,0.1)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.2)' }}>Configured</span>
          : <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: '#1c1c1e', color: '#52525b', border: '1px solid #27272a' }}>Not set</span>
        }
      >
        <div className="grid grid-cols-2 gap-4">
          {[
            { key: 'apiKey',    label: 'API Key',    placeholder: '••••••••••••' },
            { key: 'secretKey', label: 'Secret Key', placeholder: '••••••••••••' },
          ].map(({ key, label, placeholder }) => (
            <Field key={key} label={label} hint={key === 'apiKey' ? 'From Steadfast portal → API Credentials' : ''}>
              <input type="password" value={settings?.steadfast?.[key] || ''} onChange={e => set(`steadfast.${key}`, e.target.value)} placeholder={placeholder} className={inp} style={inpStyle} onFocus={onFocus} onBlur={onBlur} />
            </Field>
          ))}
        </div>
        <p className="mt-4 text-xs" style={{ color: '#52525b' }}>
          For fraud check accounts (cookie-based login), see{' '}
          <Link href="/admin/fraud-accounts" className="underline" style={{ color: '#C4813A' }}>Fraud Accounts</Link>.
        </p>
      </SectionCard>

      {/* Webhook */}
      <SectionCard
        title="Delivery Status Webhook"
        accent="#3b82f6"
        icon={<><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></>}
        action={
          <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={hasSecret ? { backgroundColor: 'rgba(74,222,128,0.1)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.2)' } : { backgroundColor: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }}>
            {hasSecret ? 'Secured' : 'No secret'}
          </span>
        }
      >
        <div className="space-y-5">
          {/* How it works */}
          <div className="flex items-start gap-3 p-3.5 rounded-xl" style={{ backgroundColor: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.15)' }}>
            <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" stroke="#60a5fa" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            <p className="text-xs leading-relaxed" style={{ color: '#71717a' }}>
              Steadfast calls this URL every time a delivery status changes (in transit, delivered, cancelled, etc.). Paste it in <strong className="text-white">Steadfast Portal → Settings → Webhook URL</strong>. Orders update automatically — no manual action needed.
            </p>
          </div>

          {/* Webhook secret */}
          <Field label="Webhook Secret" hint="Added as ?secret= to your URL. Steadfast includes it so we can reject fake requests.">
            <div className="flex gap-2">
              <input
                type="text"
                value={settings?.steadfast?.webhookSecret || ''}
                onChange={e => set('steadfast.webhookSecret', e.target.value)}
                placeholder="Generate or paste a secret…"
                className={`${inp} font-mono flex-1`}
                style={inpStyle}
                onFocus={onFocus}
                onBlur={onBlur}
              />
              <button
                type="button"
                onClick={generateSecret}
                title="Generate random secret"
                className="px-3 rounded-xl text-xs font-semibold flex-shrink-0 transition-opacity hover:opacity-80"
                style={{ backgroundColor: '#1c1c1e', color: '#a1a1aa', border: '1px solid #27272a' }}
              >
                Generate
              </button>
            </div>
          </Field>

          {/* Webhook URL */}
          <Field label="Webhook URL" hint="Copy this and paste into Steadfast portal. Save settings first to lock in the secret.">
            <div className="flex gap-2">
              <div className="flex-1 px-3.5 py-2.5 rounded-xl text-xs font-mono truncate" style={{ backgroundColor: '#0d0d10', border: '1.5px solid #27272a', color: '#71717a' }}>
                {webhookUrl || 'Save settings to generate URL'}
              </div>
              <button
                type="button"
                onClick={copyUrl}
                disabled={!webhookUrl}
                className="inline-flex items-center gap-1.5 px-3.5 rounded-xl text-xs font-semibold flex-shrink-0 transition-opacity hover:opacity-80 disabled:opacity-40"
                style={{ backgroundColor: copied ? 'rgba(74,222,128,0.1)' : '#1c1c1e', color: copied ? '#4ade80' : '#a1a1aa', border: `1px solid ${copied ? 'rgba(74,222,128,0.3)' : '#27272a'}` }}
              >
                {copied
                  ? <><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>Copied</>
                  : <><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>Copy</>
                }
              </button>
            </div>
          </Field>

          {/* Status mapping reference */}
          <div>
            <p className="text-xs font-semibold mb-2" style={{ color: '#52525b' }}>Steadfast → Order status mapping</p>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { sf: 'delivered',         our: 'Delivered',   color: '#4ade80' },
                { sf: 'partial_delivered', our: 'Delivered',   color: '#4ade80' },
                { sf: 'in_transit',        our: 'Shipped',     color: '#22d3ee' },
                { sf: 'picked_up',         our: 'Shipped',     color: '#22d3ee' },
                { sf: 'at_dc',             our: 'Shipped',     color: '#22d3ee' },
                { sf: 'cancelled',         our: 'Cancelled',   color: '#f87171' },
                { sf: 'returned',          our: 'Cancelled',   color: '#f87171' },
                { sf: 'hold',              our: 'No change',   color: '#52525b' },
              ].map(r => (
                <div key={r.sf} className="flex items-center justify-between px-3 py-1.5 rounded-lg text-xs" style={{ backgroundColor: '#0d0d10', border: '1px solid #1c1c1e' }}>
                  <span className="font-mono" style={{ color: '#52525b' }}>{r.sf}</span>
                  <span className="font-semibold" style={{ color: r.color }}>→ {r.our}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Webhook test */}
          <div className="pt-4" style={{ borderTop: '1px solid #1c1c1e' }}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm font-medium text-white">Test Webhook</p>
                <p className="text-xs mt-0.5" style={{ color: '#52525b' }}>
                  Fires a real POST to your webhook endpoint. Uses an existing shipped order as the test payload. Does not change any order status.
                </p>
              </div>
              <button
                type="button"
                onClick={handleTestWebhook}
                disabled={testing}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80 disabled:opacity-50 flex-shrink-0 ml-4"
                style={{ backgroundColor: '#1c1c1e', color: '#e4e4e7', border: '1px solid #27272a' }}
              >
                {testing
                  ? <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                  : <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                }
                {testing ? 'Testing…' : 'Run Test'}
              </button>
            </div>

            {testResult && (
              <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${testResult.ok ? 'rgba(74,222,128,0.25)' : 'rgba(239,68,68,0.25)'}` }}>
                {/* Result header */}
                <div className="flex items-center gap-3 px-4 py-3" style={{ backgroundColor: testResult.ok ? 'rgba(74,222,128,0.06)' : 'rgba(239,68,68,0.06)', borderBottom: `1px solid ${testResult.ok ? 'rgba(74,222,128,0.15)' : 'rgba(239,68,68,0.15)'}` }}>
                  {testResult.ok
                    ? <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="#4ade80" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                    : <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="#f87171" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                  }
                  <p className="text-sm font-semibold" style={{ color: testResult.ok ? '#4ade80' : '#f87171' }}>
                    {testResult.ok ? 'Webhook is working' : 'Webhook failed'}
                  </p>
                  {testResult.latencyMs && (
                    <span className="ml-auto text-xs font-mono" style={{ color: '#52525b' }}>{testResult.latencyMs}ms</span>
                  )}
                </div>
                {/* Result body */}
                <div className="p-4 space-y-2 text-xs" style={{ backgroundColor: '#0d0d10' }}>
                  {testResult.error && (
                    <p style={{ color: '#f87171' }}>{testResult.error}</p>
                  )}
                  {testResult.testOrderNumber && (
                    <div className="flex justify-between">
                      <span style={{ color: '#52525b' }}>Test order</span>
                      <span className="font-mono text-white">{testResult.testOrderNumber}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span style={{ color: '#52525b' }}>HTTP response</span>
                    <span className="font-mono" style={{ color: testResult.response?.status === 200 ? '#4ade80' : '#f87171' }}>{testResult.response?.status ?? '—'}</span>
                  </div>
                  {testResult.response?.body && (
                    <div className="flex justify-between">
                      <span style={{ color: '#52525b' }}>matched</span>
                      <span className="font-mono" style={{ color: '#a1a1aa' }}>{String(testResult.response.body.matched ?? '—')}</span>
                    </div>
                  )}
                  {testResult.note && (
                    <p className="pt-1" style={{ color: '#52525b' }}>{testResult.note}</p>
                  )}
                  {!testResult.usedRealOrder && testResult.ok && (
                    <p style={{ color: '#fbbf24' }}>No shipped order found — used a dummy ID. Connectivity confirmed but order matching not tested.</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </SectionCard>

      {/* Manual sync */}
      <SectionCard
        title="Manual Status Sync"
        accent="#8b5cf6"
        icon={<><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></>}
      >
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-sm text-white font-medium">Sync shipped orders from Steadfast</p>
            <p className="text-xs mt-1 leading-relaxed" style={{ color: '#52525b' }}>
              Polls Steadfast for the latest status of every shipped order. Use this if the webhook missed updates or you want to force a refresh. Checks up to 50 orders per run.
            </p>
            {syncLog && (
              <div className="mt-3 space-y-1">
                <p className="text-xs font-semibold" style={{ color: '#71717a' }}>Last sync — {syncLog.synced} checked, {syncLog.updated} updated{syncLog.errors > 0 ? `, ${syncLog.errors} errors` : ''}</p>
                {syncLog.log?.filter(l => l.changed || l.error).map((l, i) => (
                  <div key={i} className="text-xs flex gap-2" style={{ color: l.error ? '#f87171' : '#4ade80' }}>
                    <span className="font-mono">{l.orderNumber}</span>
                    {l.error ? <span>{l.error}</span> : <span>{l.from} → {l.to}</span>}
                  </div>
                ))}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={handleSync}
            disabled={syncing || !configured}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80 disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
            style={{ backgroundColor: 'rgba(139,92,246,0.12)', color: '#a78bfa', border: '1px solid rgba(139,92,246,0.25)' }}
          >
            {syncing
              ? <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
              : <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
            }
            {syncing ? 'Syncing…' : 'Sync Now'}
          </button>
        </div>
      </SectionCard>
    </div>
  )
}

// ─── nav config ───────────────────────────────────────────────────────────────
const NAV = [
  {
    id: 'storage',
    label: 'Storage',
    icon: <><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></>,
  },
  {
    id: 'email',
    label: 'Email',
    icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>,
  },
  {
    id: 'courier',
    label: 'Courier',
    icon: <><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></>,
  },
]

// ─── page ─────────────────────────────────────────────────────────────────────
export default function SettingsPage() {
  const [settings, setSettings]     = useState(null)
  const [loading, setLoading]       = useState(true)
  const [saving, setSaving]         = useState(false)
  const [message, setMessage]       = useState(null)
  const [activeSection, setActive]  = useState('storage')
  const [token, setToken]           = useState('')

  useEffect(() => {
    const t = localStorage.getItem('sb-admin-token') || ''
    setToken(t)
    fetch('/api/admin/settings', { headers: { Authorization: `Bearer ${t}` } })
      .then(r => r.json())
      .then(d => { setSettings(d); setLoading(false) })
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
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ uploadMode: settings.uploadMode, cloudinary: settings.cloudinary, email: settings.email, steadfast: settings.steadfast }),
      })
      res.ok ? flash('success', 'Settings saved.') : flash('error', 'Failed to save.')
    } catch { flash('error', 'Connection error.') }
    setSaving(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#C4813A', borderTopColor: 'transparent' }} />
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">

      {/* ── Top bar ── */}
      <div className="flex-shrink-0 flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid #1c1c1e' }}>
        <div>
          <h1 className="text-lg font-bold text-white">Settings</h1>
          <p className="text-xs mt-0.5" style={{ color: '#52525b' }}>Storage, email & integrations</p>
        </div>
        <div className="flex items-center gap-3">
          {message && (
            <span className="text-xs px-3 py-1.5 rounded-xl font-medium" style={{ backgroundColor: message.type === 'success' ? 'rgba(74,222,128,0.08)' : 'rgba(239,68,68,0.08)', border: `1px solid ${message.type === 'success' ? 'rgba(74,222,128,0.25)' : 'rgba(239,68,68,0.25)'}`, color: message.type === 'success' ? '#4ade80' : '#f87171' }}>
              {message.text}
            </span>
          )}
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-80 disabled:opacity-50"
            style={{ backgroundColor: '#C4813A' }}
          >
            {saving && <Spinner />}
            {saving ? 'Saving…' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* ── Body: nav + content ── */}
      <div className="flex-1 flex min-h-0">

        {/* Left nav */}
        <aside className="flex-shrink-0 p-4 space-y-1" style={{ width: 220, borderRight: '1px solid #1c1c1e' }}>
          {NAV.map(n => (
            <NavItem key={n.id} id={n.id} label={n.label} icon={n.icon} active={activeSection === n.id} onClick={setActive} />
          ))}
          <div style={{ borderTop: '1px solid #1c1c1e', paddingTop: 12, marginTop: 8 }}>
            <Link
              href="/admin/fraud-accounts"
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all"
              style={{ color: '#71717a' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#1c1c1e'; e.currentTarget.style.color = '#e4e4e7' }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#71717a' }}
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              Fraud Accounts
              <svg className="w-3 h-3 ml-auto" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
            </Link>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {activeSection === 'storage' && <StorageSection settings={settings} set={set} flash={flash} token={token} />}
          {activeSection === 'email'   && <EmailSection   settings={settings} set={set} flash={flash} token={token} />}
          {activeSection === 'courier' && <CourierSection settings={settings} set={set} token={token} flash={flash} />}
        </main>
      </div>
    </div>
  )
}
