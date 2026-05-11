'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import ImageUpload from '@/components/admin/ImageUpload'

const EMPTY = {
  name: { bn: '', en: '' },
  slug: '',
  description: { bn: '', en: '' },
  image: '',
}

const inputStyle = {
  backgroundColor: '#1c1c1e',
  border: '1.5px solid #3f3f46',
  color: '#e4e4e7',
}

const focusStyle = { borderColor: '#C4813A' }
const blurStyle = { borderColor: '#3f3f46' }

export default function CategoryForm({ category, mode = 'create' }) {
  const router = useRouter()
  const [form, setForm] = useState(category || EMPTY)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const slugify = (str) => str.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')

  const set = (path, value) => {
    setForm(prev => {
      const parts = path.split('.')
      if (parts.length === 1) return { ...prev, [path]: value }
      return { ...prev, [parts[0]]: { ...prev[parts[0]], [parts[1]]: value } }
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    const token = localStorage.getItem('sb-admin-token')

    try {
      const url = mode === 'create' ? '/api/categories' : `/api/categories/${category.slug}`
      const res = await fetch(url, {
        method: mode === 'create' ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        router.push('/admin/categories')
        router.refresh()
      } else {
        const data = await res.json()
        setError(data.error || 'An error occurred')
      }
    } catch {
      setError('Connection error')
    }
    setSaving(false)
  }

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-white">
            {mode === 'create' ? 'Add New Category' : 'Edit Category'}
          </h1>
          <p className="text-sm mt-0.5" style={{ color: '#71717a' }}>Fill in both Bengali and English fields</p>
        </div>
        <button
          type="button"
          onClick={() => router.push('/admin/categories')}
          className="flex items-center gap-1.5 text-sm transition-colors"
          style={{ color: '#71717a' }}
          onMouseEnter={e => e.currentTarget.style.color = '#e4e4e7'}
          onMouseLeave={e => e.currentTarget.style.color = '#71717a'}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M19 12H5"/><path d="m12 5-7 7 7 7"/>
          </svg>
          Back
        </button>
      </div>

      {error && (
        <div className="mb-5 rounded-xl px-4 py-3 text-sm flex items-center gap-2" style={{ backgroundColor: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)', color: '#f87171' }}>
          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <section className="rounded-2xl p-6 space-y-4" style={{ backgroundColor: '#111113', border: '1px solid #27272a' }}>
          <h2 className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#71717a' }}>Category Details</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: '#71717a' }}>Name (Bengali)</label>
              <input
                value={form.name.bn}
                onChange={e => set('name.bn', e.target.value)}
                placeholder="বিভাগের নাম"
                required
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all"
                style={inputStyle}
                onFocus={e => Object.assign(e.target.style, focusStyle)}
                onBlur={e => Object.assign(e.target.style, blurStyle)}
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: '#71717a' }}>Name (English)</label>
              <input
                value={form.name.en}
                onChange={e => {
                  set('name.en', e.target.value)
                  if (mode === 'create') set('slug', slugify(e.target.value))
                }}
                placeholder="Category name"
                required
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all"
                style={inputStyle}
                onFocus={e => Object.assign(e.target.style, focusStyle)}
                onBlur={e => Object.assign(e.target.style, blurStyle)}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5" style={{ color: '#71717a' }}>Slug (URL)</label>
            <input
              value={form.slug}
              onChange={e => set('slug', e.target.value)}
              placeholder="category-slug"
              required
              className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all font-mono"
              style={inputStyle}
              onFocus={e => Object.assign(e.target.style, focusStyle)}
              onBlur={e => Object.assign(e.target.style, blurStyle)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: '#71717a' }}>Description (Bengali)</label>
              <textarea
                value={form.description.bn}
                onChange={e => set('description.bn', e.target.value)}
                placeholder="বিভাগের বিবরণ..."
                rows={4}
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all resize-none"
                style={inputStyle}
                onFocus={e => Object.assign(e.target.style, focusStyle)}
                onBlur={e => Object.assign(e.target.style, blurStyle)}
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: '#71717a' }}>Description (English)</label>
              <textarea
                value={form.description.en}
                onChange={e => set('description.en', e.target.value)}
                placeholder="Category description..."
                rows={4}
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all resize-none"
                style={inputStyle}
                onFocus={e => Object.assign(e.target.style, focusStyle)}
                onBlur={e => Object.assign(e.target.style, blurStyle)}
              />
            </div>
          </div>

          <ImageUpload
            label="Image"
            value={form.image}
            onChange={url => set('image', url)}
            height="h-48"
          />
        </section>

        <div className="flex gap-3 pt-2 pb-4">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-80 disabled:opacity-50"
            style={{ backgroundColor: '#C4813A' }}
          >
            {saving && (
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
              </svg>
            )}
            {saving ? 'Saving…' : mode === 'create' ? 'Create Category' : 'Save Changes'}
          </button>
          <button
            type="button"
            onClick={() => router.push('/admin/categories')}
            className="px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors"
            style={{ backgroundColor: '#1c1c1e', color: '#a1a1aa', border: '1px solid #27272a' }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#27272a'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#1c1c1e'}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
