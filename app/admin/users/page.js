'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'

function nameToHue(name = '') {
  let h = 0
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 360
  return h
}

function Avatar({ name, avatar, size = 40 }) {
  const [imgError, setImgError] = useState(false)
  const initials = name?.trim().split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?'
  const hue = nameToHue(name)
  const style = { width: size, height: size, borderRadius: '12px', flexShrink: 0 }

  if (avatar && !imgError) {
    return (
      <img
        src={avatar}
        alt={name}
        style={{ ...style, objectFit: 'cover', border: `1px solid hsl(${hue},40%,20%)` }}
        onError={() => setImgError(true)}
      />
    )
  }
  return (
    <div style={{ ...style, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `hsl(${hue},45%,18%)`, color: `hsl(${hue},65%,62%)`, border: `1px solid hsl(${hue},40%,24%)`, fontWeight: 700, fontSize: size > 36 ? 14 : 11 }}>
      {initials}
    </div>
  )
}

function FraudBadge({ data, loading, hasNoAccounts }) {
  if (loading) return <span className="text-xs px-2 py-0.5 rounded-full animate-pulse" style={{ backgroundColor: '#27272a', color: '#52525b' }}>Checking…</span>
  if (hasNoAccounts) return null
  if (!data) return null
  const agg = data.aggregate
  const fraudCount = agg?.frauds?.length || 0
  const delivered  = agg?.total_delivered || 0
  const cancelled  = agg?.total_cancelled || 0

  if (data.error && !data.results?.length) {
    return <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: '#27272a', color: '#52525b' }}>No data</span>
  }

  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: 'rgba(74,222,128,0.1)', color: '#4ade80' }}>
        {delivered} delivered
      </span>
      {cancelled > 0 && (
        <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: 'rgba(251,191,36,0.1)', color: '#fbbf24' }}>
          {cancelled} cancelled
        </span>
      )}
      {fraudCount > 0 && (
        <span className="text-xs px-2 py-0.5 rounded-full font-bold" style={{ backgroundColor: 'rgba(239,68,68,0.12)', color: '#f87171', border: '1px solid rgba(239,68,68,0.25)' }}>
          {fraudCount} fraud
        </span>
      )}
    </div>
  )
}

function UserDrawer({ user, token, onClose, onUpdate, flash }) {
  const [fraudData, setFraudData]   = useState(null)
  const [fraudLoading, setFraudLoading] = useState(false)
  const [fraudChecked, setFraudChecked] = useState(false)
  const [hasNoAccounts, setHasNoAccounts] = useState(false)

  const checkFraud = async () => {
    if (!user.phone) return
    setFraudLoading(true)
    try {
      const res = await fetch(`/api/admin/fraud/check?phone=${encodeURIComponent(user.phone)}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const d = await res.json()
      if (d.error && !d.results?.length) setHasNoAccounts(true)
      setFraudData(d)
    } catch {}
    setFraudLoading(false)
    setFraudChecked(true)
  }

  useEffect(() => {
    if (user.phone) checkFraud()
  }, [user.id])

  const agg = fraudData?.aggregate
  const hasFrauds = (agg?.frauds?.length || 0) > 0
  const riskLevel = !fraudChecked ? null
    : hasFrauds ? 'high'
    : (agg?.total_cancelled || 0) > 2 ? 'medium'
    : 'low'

  const riskCfg = {
    high:   { color: '#f87171', bg: 'rgba(239,68,68,0.12)',  label: 'High Risk' },
    medium: { color: '#fbbf24', bg: 'rgba(251,191,36,0.12)', label: 'Caution' },
    low:    { color: '#4ade80', bg: 'rgba(74,222,128,0.12)', label: 'Low Risk' },
  }

  return (
    <div className="fixed inset-0 z-50 flex" onClick={onClose}>
      {/* Backdrop */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }} />
      {/* Drawer */}
      <div
        className="relative ml-auto h-full flex flex-col overflow-hidden"
        style={{ width: 420, maxWidth: '95vw', backgroundColor: '#111113', borderLeft: '1px solid #27272a' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 flex-shrink-0" style={{ borderBottom: '1px solid #1c1c1e' }}>
          <h2 className="text-sm font-semibold text-white">User Profile</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg transition-colors hover:bg-zinc-800" style={{ color: '#71717a' }}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Identity */}
          <div className="flex items-start gap-4">
            <Avatar name={user.name} avatar={user.avatar} size={56} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-bold text-white text-base">{user.name}</h3>
                {user.googleId && (
                  <span className="text-xs px-1.5 py-0.5 rounded-md" style={{ backgroundColor: 'rgba(66,133,244,0.12)', color: '#60a5fa' }}>Google</span>
                )}
              </div>
              <p className="text-xs mt-0.5 truncate" style={{ color: '#71717a' }}>{user.email}</p>
              {user.phone && <p className="text-xs mt-0.5 font-mono" style={{ color: '#52525b' }}>{user.phone}</p>}
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={user.role === 'admin' ? { backgroundColor: 'rgba(196,129,58,0.12)', color: '#C4813A' } : { backgroundColor: 'rgba(99,102,241,0.1)', color: '#818cf8' }}>
                  {user.role === 'admin' ? 'Admin' : 'Customer'}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={user.status === 'active' ? { backgroundColor: 'rgba(74,222,128,0.1)', color: '#4ade80' } : { backgroundColor: 'rgba(239,68,68,0.1)', color: '#f87171' }}>
                  {user.status === 'active' ? 'Active' : 'Banned'}
                </span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Total Orders', value: user.orderCount ?? 0, color: '#C4813A' },
              { label: 'Joined', value: new Date(user.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }), color: '#a1a1aa' },
            ].map(s => (
              <div key={s.label} className="p-3 rounded-xl text-center" style={{ backgroundColor: '#1c1c1e', border: '1px solid #27272a' }}>
                <p className="text-lg font-bold" style={{ color: s.color }}>{s.value}</p>
                <p className="text-xs mt-0.5" style={{ color: '#52525b' }}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* Fraud check */}
          <div className="rounded-xl overflow-hidden" style={{ border: '1px solid #27272a' }}>
            <div className="flex items-center justify-between px-4 py-3" style={{ backgroundColor: '#1c1c1e', borderBottom: fraudChecked ? '1px solid #27272a' : undefined }}>
              <div className="flex items-center gap-2">
                <svg className="w-3.5 h-3.5" fill="none" stroke="#8b5cf6" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                <span className="text-xs font-semibold" style={{ color: '#71717a' }}>Fraud Check</span>
                {fraudChecked && riskLevel && (
                  <span className="text-xs px-1.5 py-0.5 rounded-full font-bold" style={{ backgroundColor: riskCfg[riskLevel].bg, color: riskCfg[riskLevel].color }}>
                    {riskCfg[riskLevel].label}
                  </span>
                )}
              </div>
              {user.phone && (
                <button onClick={checkFraud} disabled={fraudLoading} className="text-xs px-2.5 py-1 rounded-lg font-semibold disabled:opacity-50 transition-opacity hover:opacity-70" style={{ backgroundColor: 'rgba(139,92,246,0.12)', color: '#a78bfa' }}>
                  {fraudLoading ? 'Checking…' : fraudChecked ? 'Re-check' : 'Check'}
                </button>
              )}
            </div>

            {!user.phone && (
              <div className="px-4 py-3">
                <p className="text-xs" style={{ color: '#52525b' }}>No phone number on file.</p>
              </div>
            )}

            {user.phone && fraudChecked && (
              <div className="p-4 space-y-3">
                {hasNoAccounts && <p className="text-xs" style={{ color: '#52525b' }}>No fraud check accounts configured in Settings.</p>}

                {agg && !hasNoAccounts && (
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: 'Delivered', value: agg.total_delivered, color: '#4ade80' },
                      { label: 'Cancelled', value: agg.total_cancelled, color: '#fbbf24' },
                      { label: 'Frauds', value: agg.frauds?.length || 0, color: hasFrauds ? '#f87171' : '#52525b' },
                    ].map(stat => (
                      <div key={stat.label} className="text-center p-2 rounded-lg" style={{ backgroundColor: '#18181b' }}>
                        <p className="text-base font-bold" style={{ color: stat.color }}>{stat.value}</p>
                        <p className="text-xs" style={{ color: '#52525b' }}>{stat.label}</p>
                      </div>
                    ))}
                  </div>
                )}

                {hasFrauds && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold" style={{ color: '#f87171' }}>Fraud Reports</p>
                    {agg.frauds.map((f, i) => (
                      <div key={i} className="p-2.5 rounded-lg text-xs" style={{ backgroundColor: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)' }}>
                        {f.order_id && <p style={{ color: '#a1a1aa' }}>Order: <span className="font-mono">{f.order_id}</span></p>}
                        {f.reason && <p style={{ color: '#f87171' }}>{f.reason}</p>}
                        {f.note && <p style={{ color: '#71717a' }}>{f.note}</p>}
                      </div>
                    ))}
                  </div>
                )}

                {fraudData?.results?.length > 0 && (
                  <div className="flex gap-2 flex-wrap">
                    {fraudData.results.map((r, i) => (
                      <span key={i} className="text-xs px-2 py-0.5 rounded-md" style={{ backgroundColor: '#1c1c1e', color: r.error ? '#f87171' : '#52525b' }}>
                        {r.label || r.provider} {r.error ? '✗' : '✓'}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#3f3f46' }}>Actions</p>
            <button
              onClick={() => {
                if (!confirm(`${user.status === 'active' ? 'Ban' : 'Activate'} ${user.name}?`)) return
                onUpdate(user.id, { status: user.status === 'active' ? 'banned' : 'active' })
              }}
              className="w-full py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80"
              style={user.status === 'active'
                ? { backgroundColor: 'rgba(239,68,68,0.08)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }
                : { backgroundColor: 'rgba(74,222,128,0.08)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.2)' }}
            >
              {user.status === 'active' ? 'Ban User' : 'Activate User'}
            </button>
            {user.role !== 'admin' && (
              <button
                onClick={() => {
                  if (!confirm(`Promote ${user.name} to Admin?`)) return
                  onUpdate(user.id, { role: 'admin' })
                }}
                className="w-full py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80"
                style={{ backgroundColor: 'rgba(196,129,58,0.08)', color: '#C4813A', border: '1px solid rgba(196,129,58,0.2)' }}
              >
                Promote to Admin
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AdminUsersPage() {
  const [users, setUsers]         = useState([])
  const [loading, setLoading]     = useState(true)
  const [page, setPage]           = useState(1)
  const [pages, setPages]         = useState(1)
  const [total, setTotal]         = useState(0)
  const [msg, setMsg]             = useState(null)
  const [search, setSearch]       = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [selectedUser, setSelectedUser] = useState(null)
  const [token, setToken]         = useState('')
  const [fraudCache, setFraudCache] = useState({})
  const [fraudLoading, setFraudLoading] = useState({})
  const searchTimer = useRef(null)

  useEffect(() => { setToken(localStorage.getItem('sb-admin-token') || '') }, [])

  const flash = (type, text) => { setMsg({ type, text }); setTimeout(() => setMsg(null), 4000) }

  const load = useCallback(async () => {
    if (!token) return
    setLoading(true)
    const q = search ? `&search=${encodeURIComponent(search)}` : ''
    const res = await fetch(`/api/admin/users?page=${page}&limit=20${q}`, { headers: { Authorization: `Bearer ${token}` } })
    const d = await res.json()
    setUsers(d.users || [])
    setPages(d.pages || 1)
    setTotal(d.total || 0)
    setLoading(false)
  }, [page, search, token])

  useEffect(() => { load() }, [load])

  // Auto-check fraud for visible users that have a phone
  useEffect(() => {
    if (!token || users.length === 0) return
    const unchecked = users.filter(u => u.phone && !fraudCache[u.id] && !fraudLoading[u.id])
    if (unchecked.length === 0) return

    const checkBatch = async () => {
      const batch = unchecked.slice(0, 5) // check up to 5 at a time
      await Promise.all(batch.map(async (u) => {
        setFraudLoading(prev => ({ ...prev, [u.id]: true }))
        try {
          const res = await fetch(`/api/admin/fraud/check?phone=${encodeURIComponent(u.phone)}`, {
            headers: { Authorization: `Bearer ${token}` },
          })
          const d = await res.json()
          setFraudCache(prev => ({ ...prev, [u.id]: d }))
        } catch {}
        setFraudLoading(prev => ({ ...prev, [u.id]: false }))
      }))
    }
    checkBatch()
  }, [users, token])

  const handleUpdate = async (id, updates) => {
    const res = await fetch(`/api/admin/users/${id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(updates),
    })
    const d = await res.json()
    if (res.ok) {
      setUsers(prev => prev.map(u => u.id === id ? { ...u, ...d } : u))
      if (selectedUser?.id === id) setSelectedUser(prev => ({ ...prev, ...d }))
      flash('success', 'User updated.')
    } else {
      flash('error', d.error || 'Something went wrong.')
    }
  }

  const handleSearchChange = (e) => {
    setSearchInput(e.target.value)
    clearTimeout(searchTimer.current)
    searchTimer.current = setTimeout(() => {
      setSearch(e.target.value)
      setPage(1)
    }, 400)
  }

  const openDrawer = (u) => setSelectedUser(u)
  const closeDrawer = () => setSelectedUser(null)

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-white">Users</h1>
          <p className="text-xs mt-1" style={{ color: '#52525b' }}>
            {total} registered user{total !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <svg className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="#52525b" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="search"
            placeholder="Search by name or email…"
            value={searchInput}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all"
            style={{ backgroundColor: '#111113', border: '1.5px solid #27272a' }}
            onFocus={e => e.target.style.borderColor = '#C4813A'}
            onBlur={e => e.target.style.borderColor = '#27272a'}
          />
        </div>
      </div>

      {msg && (
        <div className="mb-5 rounded-xl px-4 py-3 text-sm flex items-center gap-2" style={{ backgroundColor: msg.type === 'success' ? 'rgba(74,222,128,0.08)' : 'rgba(239,68,68,0.08)', border: `1px solid ${msg.type === 'success' ? 'rgba(74,222,128,0.25)' : 'rgba(239,68,68,0.25)'}`, color: msg.type === 'success' ? '#4ade80' : '#f87171' }}>
          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: msg.type === 'success' ? '#4ade80' : '#f87171' }} />
          {msg.text}
        </div>
      )}

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" style={{ minWidth: 700 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #1c1c1e' }}>
                {['User', 'Contact', 'Orders', 'Fraud History', 'Role', 'Status', ''].map(h => (
                  <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#3f3f46' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <div className="flex justify-center">
                      <div className="w-5 h-5 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#C4813A', borderTopColor: 'transparent' }} />
                    </div>
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: '#1c1c1e' }}>
                        <svg className="w-5 h-5" fill="none" stroke="#3f3f46" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
                        </svg>
                      </div>
                      <p className="text-sm" style={{ color: '#52525b' }}>
                        {search ? `No users match "${search}"` : 'No users yet.'}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : users.map((u, i) => (
                <tr
                  key={u.id}
                  className="hover:bg-[#18181b] transition-colors cursor-pointer"
                  style={{ borderBottom: i < users.length - 1 ? '1px solid #18181b' : 'none' }}
                  onClick={() => openDrawer(u)}
                >
                  {/* User */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={u.name} avatar={u.avatar} size={36} />
                      <div className="min-w-0">
                        <p className="font-semibold text-white truncate max-w-[160px]">{u.name}</p>
                        <p className="text-xs mt-0.5 truncate max-w-[160px]" style={{ color: '#52525b' }}>{u.email}</p>
                      </div>
                      {u.googleId && (
                        <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="#60a5fa">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                      )}
                    </div>
                  </td>

                  {/* Contact */}
                  <td className="px-5 py-4">
                    {u.phone ? (
                      <p className="text-xs font-mono" style={{ color: '#71717a' }}>{u.phone}</p>
                    ) : (
                      <p className="text-xs" style={{ color: '#3f3f46' }}>—</p>
                    )}
                  </td>

                  {/* Orders */}
                  <td className="px-5 py-4">
                    <span className="text-sm font-semibold" style={{ color: u.orderCount > 0 ? '#C4813A' : '#52525b' }}>
                      {u.orderCount}
                    </span>
                  </td>

                  {/* Fraud history */}
                  <td className="px-5 py-4">
                    {u.phone ? (
                      <FraudBadge
                        data={fraudCache[u.id]}
                        loading={fraudLoading[u.id]}
                        hasNoAccounts={fraudCache[u.id]?.error && !fraudCache[u.id]?.results?.length}
                      />
                    ) : (
                      <span className="text-xs" style={{ color: '#3f3f46' }}>No phone</span>
                    )}
                  </td>

                  {/* Role */}
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={u.role === 'admin'
                        ? { backgroundColor: 'rgba(196,129,58,0.12)', color: '#C4813A' }
                        : { backgroundColor: 'rgba(99,102,241,0.1)', color: '#818cf8' }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: u.role === 'admin' ? '#C4813A' : '#818cf8' }} />
                      {u.role === 'admin' ? 'Admin' : 'Customer'}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={u.status === 'active'
                        ? { backgroundColor: 'rgba(74,222,128,0.1)', color: '#4ade80' }
                        : { backgroundColor: 'rgba(239,68,68,0.1)', color: '#f87171' }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: u.status === 'active' ? '#4ade80' : '#f87171' }} />
                      {u.status === 'active' ? 'Active' : 'Banned'}
                    </span>
                  </td>

                  {/* Quick actions */}
                  <td className="px-5 py-4 text-right" onClick={e => e.stopPropagation()}>
                    <div className="flex items-center gap-2 justify-end flex-wrap">
                      <button
                        onClick={() => {
                          if (!confirm(`${u.status === 'active' ? 'Ban' : 'Activate'} this user?`)) return
                          handleUpdate(u.id, { status: u.status === 'active' ? 'banned' : 'active' })
                        }}
                        className="text-xs px-3 py-1.5 rounded-lg font-semibold transition-opacity hover:opacity-80"
                        style={u.status === 'active'
                          ? { backgroundColor: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }
                          : { backgroundColor: 'rgba(74,222,128,0.1)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.2)' }}
                      >
                        {u.status === 'active' ? 'Ban' : 'Activate'}
                      </button>
                      {u.role !== 'admin' && (
                        <button
                          onClick={() => {
                            if (!confirm('Promote to Admin?')) return
                            handleUpdate(u.id, { role: 'admin' })
                          }}
                          className="text-xs px-3 py-1.5 rounded-lg font-semibold transition-opacity hover:opacity-80"
                          style={{ backgroundColor: 'rgba(196,129,58,0.1)', color: '#C4813A', border: '1px solid rgba(196,129,58,0.2)' }}
                        >
                          Make Admin
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {pages > 1 && (
        <div className="flex items-center justify-center gap-3 mt-6">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium disabled:opacity-30" style={{ backgroundColor: '#111113', color: '#a1a1aa', border: '1px solid #27272a' }}>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
            Prev
          </button>
          <span className="text-sm font-medium" style={{ color: '#52525b' }}>{page} / {pages}</span>
          <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium disabled:opacity-30" style={{ backgroundColor: '#111113', color: '#a1a1aa', border: '1px solid #27272a' }}>
            Next
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
      )}

      {/* User detail drawer */}
      {selectedUser && (
        <UserDrawer
          user={selectedUser}
          token={token}
          onClose={closeDrawer}
          onUpdate={handleUpdate}
          flash={flash}
        />
      )}
    </div>
  )
}
