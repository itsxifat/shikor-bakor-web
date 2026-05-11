'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function CategoryListClient({ categories, products }) {
  const router = useRouter()
  const [deleting, setDeleting] = useState(null)

  const productCount = (slug) => products.filter(p => p.category === slug).length

  const handleDelete = async (slug, name) => {
    const count = productCount(slug)
    const msg = count > 0
      ? `"${name}" has ${count} product(s). Delete anyway?`
      : `Delete category "${name}"?`
    if (!confirm(msg)) return

    setDeleting(slug)
    const token = localStorage.getItem('sb-admin-token')
    const res = await fetch(`/api/categories/${slug}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
    setDeleting(null)
    if (res.ok) router.refresh()
    else alert('Failed to delete category.')
  }

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-white">Categories</h1>
          <p className="text-gray-400 text-sm mt-0.5">{categories.length} total</p>
        </div>
        <Link
          href="/admin/categories/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-80 flex-shrink-0"
          style={{ backgroundColor: '#C4813A' }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          New Category
        </Link>
      </div>

      {categories.length === 0 ? (
        <div className="rounded-2xl border p-12 text-center" style={{ backgroundColor: '#111113', borderColor: '#27272a' }}>
          <p className="text-gray-400 mb-4">No categories yet.</p>
          <Link href="/admin/categories/new" className="text-sm font-medium hover:underline" style={{ color: '#C4813A' }}>
            Create your first category →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {categories.map(cat => (
            <div
              key={cat.id}
              className="rounded-2xl border p-5 flex flex-col gap-3 transition-colors"
              style={{ backgroundColor: '#111113', borderColor: '#27272a' }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-semibold text-white truncate">{cat.name.en}</p>
                  <p className="text-sm mt-0.5 truncate" style={{ color: '#71717a' }}>{cat.name.bn}</p>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full flex-shrink-0" style={{ backgroundColor: 'rgba(196,129,58,0.15)', color: '#C4813A' }}>
                  {productCount(cat.slug)} products
                </span>
              </div>

              <p className="text-xs font-mono px-2 py-1 rounded-lg w-fit" style={{ backgroundColor: '#1c1c1e', color: '#71717a' }}>
                {cat.slug}
              </p>

              {cat.description?.en && (
                <p className="text-xs line-clamp-2" style={{ color: '#a1a1aa' }}>{cat.description.en}</p>
              )}

              <div className="flex items-center gap-2 pt-1 mt-auto border-t" style={{ borderColor: '#27272a' }}>
                <Link
                  href={`/admin/categories/${cat.id}`}
                  className="flex items-center gap-1.5 text-xs font-medium transition-opacity hover:opacity-80"
                  style={{ color: '#C4813A' }}
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                  </svg>
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(cat.slug, cat.name.en)}
                  disabled={deleting === cat.slug}
                  className="flex items-center gap-1.5 text-xs font-medium ml-auto disabled:opacity-40 transition-opacity hover:opacity-80"
                  style={{ color: '#f87171' }}
                >
                  {deleting === cat.slug
                    ? <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                    : <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M9 6V4h6v2"/></svg>
                  }
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
