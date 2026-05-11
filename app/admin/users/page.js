'use client'

import { useState, useEffect, useCallback } from 'react'

export default function AdminUsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [msg, setMsg] = useState(null)

  const flash = (type, text) => { setMsg({ type, text }); setTimeout(() => setMsg(null), 4000) }

  const load = useCallback(async () => {
    setLoading(true)
    const token = localStorage.getItem('sb-admin-token')
    const res = await fetch(`/api/admin/users?page=${page}&limit=20`, { headers: { Authorization: `Bearer ${token}` } })
    const d = await res.json()
    setUsers(d.users || [])
    setPages(d.pages || 1)
    setTotal(d.total || 0)
    setLoading(false)
  }, [page])

  useEffect(() => { load() }, [load])

  const handleUpdate = async (id, updates) => {
    const token = localStorage.getItem('sb-admin-token')
    const res = await fetch(`/api/admin/users/${id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(updates),
    })
    const d = await res.json()
    if (res.ok) {
      setUsers(prev => prev.map(u => u.id === id ? { ...u, ...d } : u))
      flash('success', 'ব্যবহারকারী আপডেট হয়েছে।')
    } else {
      flash('error', d.error || 'সমস্যা হয়েছে।')
    }
  }

  return (
    <div className="p-4 md:p-8">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-white">ব্যবহারকারী</h1>
        <p className="text-sm mt-0.5" style={{ color: '#71717a' }}>মোট {total} জন</p>
      </div>

      {msg && (
        <div className="mb-4 rounded-xl px-4 py-3 text-sm" style={{ backgroundColor: msg.type === 'success' ? 'rgba(74,222,128,0.1)' : 'rgba(248,113,113,0.1)', border: `1px solid ${msg.type === 'success' ? 'rgba(74,222,128,0.3)' : 'rgba(248,113,113,0.3)'}`, color: msg.type === 'success' ? '#4ade80' : '#f87171' }}>
          {msg.text}
        </div>
      )}

      <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #27272a' }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: '#111113', borderBottom: '1px solid #27272a' }}>
              {['নাম / ইমেইল', 'রোল', 'স্ট্যাটাস', 'যোগ দিয়েছেন', 'অ্যাকশন'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: '#52525b' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} className="px-4 py-12 text-center" style={{ color: '#52525b' }}>লোড হচ্ছে...</td></tr>
            ) : users.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-12 text-center" style={{ color: '#52525b' }}>কোনো ব্যবহারকারী নেই।</td></tr>
            ) : users.map((u, i) => (
              <tr key={u.id} style={{ backgroundColor: i % 2 === 0 ? '#111113' : '#0d0d0f', borderBottom: '1px solid #27272a' }}>
                <td className="px-4 py-3">
                  <p className="font-medium text-white">{u.name}</p>
                  <p className="text-xs" style={{ color: '#71717a' }}>{u.email}</p>
                </td>
                <td className="px-4 py-3">
                  <span style={{ padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600', backgroundColor: u.role === 'admin' ? 'rgba(196,129,58,0.15)' : 'rgba(99,102,241,0.12)', color: u.role === 'admin' ? '#C4813A' : '#818cf8' }}>
                    {u.role === 'admin' ? 'Admin' : 'Customer'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span style={{ padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600', backgroundColor: u.status === 'active' ? 'rgba(74,222,128,0.12)' : 'rgba(239,68,68,0.12)', color: u.status === 'active' ? '#4ade80' : '#f87171' }}>
                    {u.status === 'active' ? 'সক্রিয়' : 'নিষিদ্ধ'}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs" style={{ color: '#71717a' }}>
                  {new Date(u.createdAt).toLocaleDateString('en-GB')}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2 flex-wrap">
                    <button
                      onClick={() => {
                        if (!confirm(`${u.status === 'active' ? 'নিষিদ্ধ' : 'সক্রিয়'} করবেন?`)) return
                        handleUpdate(u.id, { status: u.status === 'active' ? 'banned' : 'active' })
                      }}
                      className="text-xs px-2.5 py-1 rounded-lg font-medium transition-opacity hover:opacity-80"
                      style={{ backgroundColor: u.status === 'active' ? 'rgba(239,68,68,0.12)' : 'rgba(74,222,128,0.12)', color: u.status === 'active' ? '#f87171' : '#4ade80', border: 'none', cursor: 'pointer' }}
                    >
                      {u.status === 'active' ? 'নিষিদ্ধ করুন' : 'সক্রিয় করুন'}
                    </button>
                    {u.role !== 'admin' && (
                      <button
                        onClick={() => {
                          if (!confirm('Admin হিসেবে প্রমোট করবেন?')) return
                          handleUpdate(u.id, { role: 'admin' })
                        }}
                        className="text-xs px-2.5 py-1 rounded-lg font-medium transition-opacity hover:opacity-80"
                        style={{ backgroundColor: 'rgba(196,129,58,0.12)', color: '#C4813A', border: 'none', cursor: 'pointer' }}
                      >
                        Admin করুন
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1.5 rounded-lg text-sm disabled:opacity-40" style={{ backgroundColor: '#1c1c1e', color: '#e4e4e7', border: '1px solid #27272a' }}>পূর্ববর্তী</button>
          <span className="text-sm" style={{ color: '#71717a' }}>{page} / {pages}</span>
          <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} className="px-3 py-1.5 rounded-lg text-sm disabled:opacity-40" style={{ backgroundColor: '#1c1c1e', color: '#e4e4e7', border: '1px solid #27272a' }}>পরবর্তী</button>
        </div>
      )}
    </div>
  )
}
