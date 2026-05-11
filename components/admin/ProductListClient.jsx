'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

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
          <p className="text-gray-400 text-sm mt-0.5">{products.length} total</p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-80 flex-shrink-0"
          style={{ backgroundColor: '#C4813A' }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          New Product
        </Link>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <svg className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          type="search"
          placeholder="Search products…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-white placeholder-gray-500 outline-none"
          style={{ backgroundColor: '#1c1c1e', border: '1.5px solid #3f3f46' }}
        />
      </div>

      {/* Table */}
      <div className="rounded-2xl border overflow-hidden" style={{ backgroundColor: '#111113', borderColor: '#27272a' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[560px]">
            <thead>
              <tr style={{ borderBottom: '1px solid #27272a' }}>
                <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: '#71717a' }}>Product</th>
                <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: '#71717a' }}>Category</th>
                <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: '#71717a' }}>Price</th>
                <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider hidden sm:table-cell" style={{ color: '#71717a' }}>Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {filtered.map(product => (
                <tr
                  key={product.id}
                  className="group transition-colors"
                  style={{ borderBottom: '1px solid #1c1c1e' }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1c1c1e'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      {/* Mini color dot */}
                      <div className="w-1.5 h-8 rounded-full flex-shrink-0" style={{ backgroundColor: product.featured ? '#C4813A' : '#3f3f46' }} aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="font-medium text-white truncate">{product.name.en}</p>
                        <p className="text-xs mt-0.5 truncate" style={{ color: '#71717a' }}>{product.name.bn}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-xs px-2 py-1 rounded-lg capitalize" style={{ backgroundColor: '#1c1c1e', color: '#a1a1aa', border: '1px solid #3f3f46' }}>
                      {product.category}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-white">৳{product.price}</td>
                  <td className="px-4 py-3.5 hidden sm:table-cell">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      product.stock_status === 'in_stock'
                        ? 'text-green-400' : 'text-red-400'
                    }`} style={{
                      backgroundColor: product.stock_status === 'in_stock' ? 'rgba(74,222,128,0.1)' : 'rgba(248,113,113,0.1)',
                    }}>
                      {product.stock_status === 'in_stock' ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2 justify-end">
                      <Link
                        href={`/products/${product.slug}`}
                        target="_blank"
                        className="p-1.5 rounded-lg transition-colors text-gray-500 hover:text-gray-200 hover:bg-gray-800"
                        title="View on site"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                        </svg>
                      </Link>
                      <Link
                        href={`/admin/products/${product.id}`}
                        className="p-1.5 rounded-lg transition-colors hover:bg-gray-800"
                        style={{ color: '#C4813A' }}
                        title="Edit"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                      </Link>
                      <button
                        onClick={() => handleDelete(product.slug, product.name.en)}
                        disabled={deleting === product.slug}
                        className="p-1.5 rounded-lg transition-colors text-red-400 hover:bg-red-900/20 disabled:opacity-40"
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
                  <td colSpan={5} className="px-4 py-12 text-center text-gray-500">
                    {search ? 'No products match your search.' : 'No products yet.'}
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
