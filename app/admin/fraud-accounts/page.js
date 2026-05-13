'use client'

import { useState, useEffect, useCallback } from 'react'

const inp = 'w-full px-3.5 py-2.5 rounded-xl text-sm outline-none transition-all font-mono'
const inpStyle = { backgroundColor: '#0d0d10', border: '1.5px solid #27272a', color: '#e4e4e7' }
const onFocus = e => (e.target.style.borderColor = '#C4813A')
const onBlur  = e => (e.target.style.borderColor = '#27272a')

const PROVIDERS = {
  steadfast: { label: 'Steadfast', base: 'steadfast.com.bd', color: '#C4813A', bg: 'rgba(196,129,58,0.12)', border: 'rgba(196,129,58,0.3)' },
  packzy:    { label: 'Packzy',    base: 'merchant.packzy.com', color: '#3b82f6', bg: 'rgba(59,130,246,0.12)', border: 'rgba(59,130,246,0.3)' },
}

function Spinner({ size = 4 }) {
  return (
    <svg className={`w-${size} h-${size} animate-spin`} fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
    </svg>
  )
}

function StatusDot({ valid }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full"
      style={valid
        ? { backgroundColor: 'rgba(74,222,128,0.1)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.2)' }
        : { backgroundColor: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }}
    >
      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: valid ? '#4ade80' : '#f87171' }} />
      {valid ? 'Session active' : 'Session expired'}
    </span>
  )
}

function AccountCard({ account, onRefresh, onToggle, onDelete, refreshingId }) {
  const cfg = PROVIDERS[account.provider] || {}
  const isRefreshing = refreshingId === account.id
  const updatedAt = account.cookiesUpdatedAt
    ? new Date(account.cookiesUpdatedAt).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
    : 'Never'

  return (
    <div
      className="rounded-2xl overflow-hidden transition-all"
      style={{ backgroundColor: '#111113', border: `1px solid ${account.active ? '#27272a' : '#1c1c1e'}`, opacity: account.active ? 1 : 0.6 }}
    >
      {/* Card header */}
      <div className="flex items-center gap-4 px-5 py-4" style={{ borderBottom: '1px solid #1c1c1e' }}>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-xs" style={{ backgroundColor: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}>
          {cfg.label?.slice(0, 2).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="font-semibold text-white text-sm truncate">{account.label || account.email}</p>
            <span className="text-xs px-2 py-0.5 rounded-md font-medium" style={{ backgroundColor: cfg.bg, color: cfg.color }}>
              {cfg.label}
            </span>
          </div>
          <p className="text-xs mt-0.5 truncate font-mono" style={{ color: '#52525b' }}>{account.email}</p>
        </div>
        <StatusDot valid={account.sessionValid} />
      </div>

      {/* Card body */}
      <div className="px-5 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-5 text-xs" style={{ color: '#52525b' }}>
          <div className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            Last refresh: {updatedAt}
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            {cfg.base}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Refresh session */}
          <button
            onClick={() => onRefresh(account.id)}
            disabled={isRefreshing}
            title="Re-login & refresh session cookies"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-opacity hover:opacity-70 disabled:opacity-40"
            style={{ backgroundColor: '#1c1c1e', color: '#a1a1aa', border: '1px solid #27272a' }}
          >
            <svg className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
            </svg>
            {isRefreshing ? 'Refreshing…' : 'Refresh'}
          </button>

          {/* Enable / Disable */}
          <button
            onClick={() => onToggle(account.id, !account.active)}
            title={account.active ? 'Disable account' : 'Enable account'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-opacity hover:opacity-70"
            style={account.active
              ? { backgroundColor: 'rgba(251,191,36,0.08)', color: '#fbbf24', border: '1px solid rgba(251,191,36,0.2)' }
              : { backgroundColor: 'rgba(74,222,128,0.08)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.2)' }}
          >
            {account.active ? (
              <><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="8" y1="12" x2="16" y2="12"/></svg>Disable</>
            ) : (
              <><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>Enable</>
            )}
          </button>

          {/* Delete */}
          <button
            onClick={() => onDelete(account.id)}
            title="Remove account"
            className="p-1.5 rounded-lg transition-opacity hover:opacity-70"
            style={{ backgroundColor: 'rgba(239,68,68,0.08)', color: '#f87171', border: '1px solid rgba(239,68,68,0.15)' }}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

function AddAccountForm({ token, onAdded, flash }) {
  const [adding, setAdding] = useState(false)
  const [form, setForm] = useState({ provider: 'steadfast', label: '', email: '', password: '' })
  const f = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setAdding(true)
    try {
      const res = await fetch('/api/admin/fraud/accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(form),
      })
      const d = await res.json()
      if (res.ok) {
        flash('success', `${PROVIDERS[form.provider]?.label} account verified and added.`)
        setForm({ provider: 'steadfast', label: '', email: '', password: '' })
        onAdded()
      } else {
        flash('error', d.error || 'Failed to add account.')
      }
    } catch { flash('error', 'Connection error.') }
    setAdding(false)
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}>
      <div className="px-6 py-4" style={{ borderBottom: '1px solid #1c1c1e' }}>
        <h3 className="text-sm font-semibold text-white">Add New Account</h3>
        <p className="text-xs mt-0.5" style={{ color: '#52525b' }}>Credentials are verified by logging in before saving.</p>
      </div>

      <div className="p-6 space-y-5">
        {/* Provider picker */}
        <div>
          <p className="text-xs font-semibold mb-2" style={{ color: '#71717a' }}>Provider</p>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(PROVIDERS).map(([val, cfg]) => (
              <button
                key={val}
                type="button"
                onClick={() => f('provider', val)}
                className="flex items-center gap-3 p-3.5 rounded-xl text-left transition-all"
                style={form.provider === val
                  ? { backgroundColor: cfg.bg, border: `1.5px solid ${cfg.color}` }
                  : { backgroundColor: '#0d0d10', border: '1.5px solid #27272a' }}
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs flex-shrink-0" style={{ backgroundColor: form.provider === val ? cfg.bg : '#1c1c1e', color: form.provider === val ? cfg.color : '#52525b', border: `1px solid ${form.provider === val ? cfg.border : '#27272a'}` }}>
                  {cfg.label.slice(0, 2)}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: form.provider === val ? cfg.color : '#e4e4e7' }}>{cfg.label}</p>
                  <p className="text-xs" style={{ color: '#52525b' }}>{cfg.base}</p>
                </div>
                {form.provider === val && (
                  <svg className="w-4 h-4 ml-auto flex-shrink-0" fill="none" stroke={cfg.color} strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Fields */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: '#71717a' }}>Label <span style={{ color: '#3f3f46' }}>(optional)</span></label>
            <input type="text" value={form.label} onChange={e => f('label', e.target.value)} placeholder="e.g. Account #1" className={inp} style={inpStyle} onFocus={onFocus} onBlur={onBlur} />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: '#71717a' }}>Email</label>
            <input type="email" required value={form.email} onChange={e => f('email', e.target.value)} placeholder="you@example.com" className={inp} style={inpStyle} onFocus={onFocus} onBlur={onBlur} />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: '#71717a' }}>Password</label>
            <input type="password" required value={form.password} onChange={e => f('password', e.target.value)} placeholder="••••••••" className={inp} style={inpStyle} onFocus={onFocus} onBlur={onBlur} />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-1" style={{ borderTop: '1px solid #1c1c1e' }}>
          <button
            type="submit"
            disabled={adding}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-80 disabled:opacity-50"
            style={{ backgroundColor: '#C4813A' }}
          >
            {adding && <Spinner />}
            {adding ? 'Verifying & adding…' : 'Add Account'}
          </button>
          <p className="text-xs" style={{ color: '#3f3f46' }}>
            We will attempt to log in to verify the credentials before saving.
          </p>
        </div>
      </div>
    </form>
  )
}

export default function FraudAccountsPage() {
  const [accounts, setAccounts]   = useState([])
  const [loading, setLoading]     = useState(true)
  const [refreshingId, setRefreshingId] = useState(null)
  const [message, setMessage]     = useState(null)
  const [token, setToken]         = useState('')

  useEffect(() => { setToken(localStorage.getItem('sb-admin-token') || '') }, [])

  const flash = (type, text) => { setMessage({ type, text }); setTimeout(() => setMessage(null), 5000) }

  const load = useCallback(async () => {
    if (!token) return
    setLoading(true)
    const res = await fetch('/api/admin/fraud/accounts', { headers: { Authorization: `Bearer ${token}` } })
    const d = await res.json()
    setAccounts(Array.isArray(d) ? d : [])
    setLoading(false)
  }, [token])

  useEffect(() => { load() }, [load])

  const handleRefresh = async (id) => {
    setRefreshingId(id)
    const res = await fetch(`/api/admin/fraud/accounts/${id}`, { method: 'POST', headers: { Authorization: `Bearer ${token}` } })
    const d = await res.json()
    res.ok ? flash('success', 'Session refreshed successfully.') : flash('error', d.error || 'Refresh failed.')
    setRefreshingId(null)
    load()
  }

  const handleToggle = async (id, active) => {
    await fetch(`/api/admin/fraud/accounts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ active }),
    })
    setAccounts(prev => prev.map(a => a.id === id ? { ...a, active } : a))
  }

  const handleDelete = async (id) => {
    if (!confirm('Remove this account? This cannot be undone.')) return
    await fetch(`/api/admin/fraud/accounts/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
    setAccounts(prev => prev.filter(a => a.id !== id))
    flash('success', 'Account removed.')
  }

  const byProvider = accounts.reduce((acc, a) => {
    acc[a.provider] = [...(acc[a.provider] || []), a]
    return acc
  }, {})

  const totalActive  = accounts.filter(a => a.active).length
  const totalExpired = accounts.filter(a => a.active && !a.sessionValid).length

  return (
    <div className="h-full flex flex-col">

      {/* Top bar */}
      <div className="flex-shrink-0 flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid #1c1c1e' }}>
        <div>
          <h1 className="text-lg font-bold text-white">Fraud Check Accounts</h1>
          <p className="text-xs mt-0.5" style={{ color: '#52525b' }}>
            Steadfast & Packzy login accounts used for customer fraud lookups
          </p>
        </div>
        <div className="flex items-center gap-3">
          {message && (
            <span className="text-xs px-3 py-1.5 rounded-xl font-medium" style={{ backgroundColor: message.type === 'success' ? 'rgba(74,222,128,0.08)' : 'rgba(239,68,68,0.08)', border: `1px solid ${message.type === 'success' ? 'rgba(74,222,128,0.25)' : 'rgba(239,68,68,0.25)'}`, color: message.type === 'success' ? '#4ade80' : '#f87171' }}>
              {message.text}
            </span>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 max-w-6xl">

        {/* Stats row */}
        {accounts.length > 0 && (
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Total Accounts', value: accounts.length, color: '#a1a1aa', icon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></> },
              { label: 'Active',         value: totalActive,     color: '#4ade80', icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></> },
              { label: 'Need Refresh',   value: totalExpired,    color: totalExpired > 0 ? '#f87171' : '#52525b', icon: <><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></> },
            ].map(s => (
              <div key={s.label} className="flex items-center gap-4 p-4 rounded-2xl" style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${s.color}18` }}>
                  <svg className="w-4 h-4" fill="none" stroke={s.color} strokeWidth="2" viewBox="0 0 24 24">{s.icon}</svg>
                </div>
                <div>
                  <p className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</p>
                  <p className="text-xs" style={{ color: '#52525b' }}>{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* How it works callout */}
        <div className="flex items-start gap-4 p-4 rounded-xl" style={{ backgroundColor: 'rgba(196,129,58,0.06)', border: '1px solid rgba(196,129,58,0.15)' }}>
          <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" stroke="#C4813A" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <div className="text-xs space-y-1" style={{ color: '#71717a' }}>
            <p className="font-semibold text-white">How fraud checks work</p>
            <p>Each account logs in to Steadfast or Packzy and caches the session cookie (valid 90 min). When checking a customer phone, the system picks the first active account per provider. Add multiple accounts of the same provider to rotate when rate limited.</p>
          </div>
        </div>

        {/* Add form */}
        {token && <AddAccountForm token={token} onAdded={load} flash={flash} />}

        {/* Account list */}
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#C4813A', borderTopColor: 'transparent' }} />
          </div>
        ) : accounts.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16" style={{ color: '#52525b' }}>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: '#1c1c1e' }}>
              <svg className="w-5 h-5" fill="none" stroke="#3f3f46" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <p className="text-sm">No accounts yet. Add one above to get started.</p>
          </div>
        ) : (
          Object.entries(PROVIDERS).map(([provider, cfg]) => {
            const group = byProvider[provider] || []
            if (group.length === 0) return null
            return (
              <div key={provider}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg" style={{ backgroundColor: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}>{cfg.label}</span>
                  <span className="text-xs" style={{ color: '#52525b' }}>{group.length} account{group.length !== 1 ? 's' : ''}</span>
                </div>
                <div className="space-y-3">
                  {group.map(a => (
                    <AccountCard
                      key={a.id}
                      account={a}
                      onRefresh={handleRefresh}
                      onToggle={handleToggle}
                      onDelete={handleDelete}
                      refreshingId={refreshingId}
                    />
                  ))}
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
