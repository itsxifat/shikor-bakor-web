'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

function ProductAvatar({ name }) {
  const initials = (name || '').slice(0, 2).toUpperCase()
  const hue = (name.charCodeAt(0) * 37) % 360
  return (
    <div
      className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0"
      style={{ background: `hsl(${hue},45%,18%)`, color: `hsl(${hue},65%,62%)`, border: `1px solid hsl(${hue},45%,24%)` }}
    >
      {initials}
    </div>
  )
}

export default function ProductListClient({ products }) {
  const router = useRouter()
  const [deleting, setDeleting] = useState(null)
  const [search, setSearch] = useState('')

  const filtered = products.filter(p =>
    p.name.en.toLowerCase().includes(search.toLowerCase()) ||
    p.name.bn.includes(search) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  )

  const handleDelete = async (slug, name) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return
    setDeleting(slug)
    const token = localStorage.getItem('sb-admin-token')
    const res = await fetch(`/api/products/${slug}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
    setDeleting(null)
    if (res.ok) router.refresh()
    else alert('Failed to delete product.')
  }

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-white">Products</h1>
          <p className="text-xs mt-1" style={{ color: '#52525b' }}>
            {filtered.length} of {products.length} product{products.length !== 1 ? 's' : ''}
            {search && ` matching "${search}"`}
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-80 flex-shrink-0"
          style={{ backgroundColor: '#C4813A' }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          New Product
        </Link>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <svg className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="#52525b" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          type="search"
          placeholder="Search by name or category…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all"
          style={{ backgroundColor: '#111113', border: '1.5px solid #27272a' }}
          onFocus={e => e.target.style.borderColor = '#C4813A'}
          onBlur={e => e.target.style.borderColor = '#27272a'}
        />
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[580px]">
            <thead>
              <tr style={{ borderBottom: '1px solid #1c1c1e' }}>
                <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#3f3f46' }}>Product</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#3f3f46' }}>Category</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#3f3f46' }}>Price</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider hidden sm:table-cell" style={{ color: '#3f3f46' }}>Status</th>
                <th className="px-5 py-3.5" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((product, i) => (
                <tr
                  key={product.id}
                  className="transition-colors"
                  style={{ borderBottom: i < filtered.length - 1 ? '1px solid #18181b' : 'none' }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#18181b'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <ProductAvatar name={product.name.en} />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-medium text-white truncate">{product.name.en}</p>
                          {product.featured && (
                            <span className="inline-flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-md font-medium" style={{ backgroundColor: 'rgba(196,129,58,0.12)', color: '#C4813A' }}>
                              <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                              Featured
                            </span>
                          )}
                        </div>
                        <p className="text-xs mt-0.5 truncate" style={{ color: '#52525b' }}>{product.name.bn}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-xs px-2 py-1 rounded-lg capitalize" style={{ backgroundColor: '#18181b', color: '#71717a', border: '1px solid #27272a' }}>
                      {product.category}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-semibold text-white">৳{product.price}</td>
                  <td className="px-5 py-4 hidden sm:table-cell">
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full"
                      style={{
                        backgroundColor: product.stock_status === 'in_stock' ? 'rgba(74,222,128,0.1)' : 'rgba(239,68,68,0.1)',
                        color: product.stock_status === 'in_stock' ? '#4ade80' : '#f87171',
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: product.stock_status === 'in_stock' ? '#4ade80' : '#f87171' }} />
                      {product.stock_status === 'in_stock' ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1 justify-end">
                      <Link
                        href={`/products/${product.slug}`}
                        target="_blank"
                        className="p-2 rounded-lg transition-all"
                        style={{ color: '#52525b' }}
                        onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#1c1c1e'; e.currentTarget.style.color = '#e4e4e7' }}
                        onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#52525b' }}
                        title="View on site"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                        </svg>
                      </Link>
                      <Link
                        href={`/admin/products/${product.id}`}
                        className="p-2 rounded-lg transition-all"
                        style={{ color: '#C4813A' }}
                        onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(196,129,58,0.1)'}
                        onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                        title="Edit"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                      </Link>
                      <button
                        onClick={() => handleDelete(product.slug, product.name.en)}
                        disabled={deleting === product.slug}
                        className="p-2 rounded-lg transition-all disabled:opacity-40"
                        style={{ color: '#52525b' }}
                        onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(239,68,68,0.1)'; e.currentTarget.style.color = '#f87171' }}
                        onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#52525b' }}
                        title="Delete"
                      >
                        {deleting === product.slug
                          ? <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                          : <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                        }
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-16 text-center">
                    <div className="flex flex-col items-center gap-3 max-w-xs mx-auto">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: '#1c1c1e' }}>
                        <svg className="w-5 h-5" fill="none" stroke="#3f3f46" strokeWidth="2" viewBox="0 0 24 24">
                          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                        </svg>
                      </div>
                      <p className="text-sm font-medium" style={{ color: '#52525b' }}>
                        {search ? `No products match "${search}"` : 'No products yet'}
                      </p>
                      {!search && (
                        <Link href="/admin/products/new" className="text-xs font-semibold" style={{ color: '#C4813A' }}>
                          Add your first product →
                        </Link>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
