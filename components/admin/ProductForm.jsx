'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import ImageUpload from '@/components/admin/ImageUpload'

const EMPTY = {
  name: { bn: '', en: '' },
  slug: '',
  category: '',
  price: '',
  weight: '100g',
  currency: 'BDT',
  description: { bn: '', en: '' },
  benefits: { bn: [''], en: [''] },
  ingredients: { bn: '', en: '' },
  how_to_use: { bn: '', en: '' },
  images: [''],
  meta_title: { bn: '', en: '' },
  meta_description: { bn: '', en: '' },
  keywords: '',
  stock_status: 'in_stock',
  featured: false,
}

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
  marginBottom: '0',
}

function Field({ label, children, className = '' }) {
  return (
    <div className={className}>
      <label className="block text-xs font-medium mb-1.5" style={{ color: '#71717a' }}>{label}</label>
      {children}
    </div>
  )
}

function Input({ value, onChange, placeholder, type = 'text', required = false }) {
  return (
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      required={required}
      className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all"
      style={inputStyle}
      onFocus={e => Object.assign(e.target.style, focusStyle)}
      onBlur={e => Object.assign(e.target.style, blurStyle)}
    />
  )
}

function Textarea({ value, onChange, placeholder, rows = 4 }) {
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all resize-vertical"
      style={inputStyle}
      onFocus={e => Object.assign(e.target.style, focusStyle)}
      onBlur={e => Object.assign(e.target.style, blurStyle)}
    />
  )
}

export default function ProductForm({ product, categories, mode = 'create' }) {
  const router = useRouter()
  const [form, setForm] = useState(product
    ? { ...product, keywords: product.keywords?.join(', ') || '' }
    : EMPTY
  )
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const slugify = (str) => str.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')

  const set = (path, value) => {
    setForm(prev => {
      const parts = path.split('.')
      if (parts.length === 1) return { ...prev, [path]: value }
      if (parts.length === 2) return { ...prev, [parts[0]]: { ...prev[parts[0]], [parts[1]]: value } }
      return prev
    })
  }

  const setBenefit = (lang, idx, value) => {
    setForm(prev => {
      const list = [...prev.benefits[lang]]
      list[idx] = value
      return { ...prev, benefits: { ...prev.benefits, [lang]: list } }
    })
  }

  const addBenefit = () => setForm(prev => ({
    ...prev,
    benefits: { bn: [...prev.benefits.bn, ''], en: [...prev.benefits.en, ''] },
  }))

  const removeBenefit = (idx) => setForm(prev => ({
    ...prev,
    benefits: {
      bn: prev.benefits.bn.filter((_, i) => i !== idx),
      en: prev.benefits.en.filter((_, i) => i !== idx),
    },
  }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    const payload = {
      ...form,
      price: Number(form.price),
      keywords: form.keywords ? form.keywords.split(',').map(k => k.trim()).filter(Boolean) : [],
      images: form.images.filter(Boolean),
    }

    try {
      const token = localStorage.getItem('sb-admin-token')
      const url = mode === 'create' ? '/api/products' : `/api/products/${product.slug}`
      const res = await fetch(url, {
        method: mode === 'create' ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        router.push('/admin/products')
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
    <div className="p-4 md:p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-white">
            {mode === 'create' ? 'Add New Product' : 'Edit Product'}
          </h1>
          <p className="text-sm mt-0.5" style={{ color: '#71717a' }}>Fill in both Bengali and English fields</p>
        </div>
        <button
          type="button"
          onClick={() => router.push('/admin/products')}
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

        {/* Basic Info */}
        <section style={sectionStyle}>
          <h2 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: '#71717a' }}>Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Name (Bengali)">
              <Input value={form.name.bn} onChange={v => set('name.bn', v)} placeholder="পণ্যের নাম" required />
            </Field>
            <Field label="Name (English)">
              <Input
                value={form.name.en}
                onChange={v => { set('name.en', v); if (mode === 'create') set('slug', slugify(v)) }}
                placeholder="Product name"
                required
              />
            </Field>
            <Field label="Slug (URL)">
              <Input value={form.slug} onChange={v => set('slug', v)} placeholder="product-slug" required />
            </Field>
            <Field label="Category">
              <select
                value={form.category}
                onChange={e => set('category', e.target.value)}
                required
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all"
                style={inputStyle}
                onFocus={e => Object.assign(e.target.style, focusStyle)}
                onBlur={e => Object.assign(e.target.style, blurStyle)}
              >
                <option value="">Select category</option>
                {categories.map(c => (
                  <option key={c.slug} value={c.slug}>{c.name.en}</option>
                ))}
              </select>
            </Field>
            <Field label="Price (BDT)">
              <Input value={form.price} onChange={v => set('price', v)} type="number" placeholder="350" required />
            </Field>
            <Field label="Weight">
              <Input value={form.weight} onChange={v => set('weight', v)} placeholder="100g" />
            </Field>
          </div>

          <div className="flex flex-wrap gap-6 mt-5 pt-4" style={{ borderTop: '1px solid #27272a' }}>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <div
                onClick={() => set('featured', !form.featured)}
                className="w-10 h-6 rounded-full flex items-center transition-colors cursor-pointer relative"
                style={{ backgroundColor: form.featured ? '#C4813A' : '#3f3f46' }}
              >
                <div
                  className="absolute w-4 h-4 bg-white rounded-full shadow transition-transform"
                  style={{ left: form.featured ? 'calc(100% - 18px)' : '2px' }}
                />
              </div>
              <span className="text-sm" style={{ color: '#a1a1aa' }}>Featured product</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <div
                onClick={() => set('stock_status', form.stock_status === 'in_stock' ? 'out_of_stock' : 'in_stock')}
                className="w-10 h-6 rounded-full flex items-center transition-colors cursor-pointer relative"
                style={{ backgroundColor: form.stock_status === 'in_stock' ? '#4ade80' : '#3f3f46' }}
              >
                <div
                  className="absolute w-4 h-4 bg-white rounded-full shadow transition-transform"
                  style={{ left: form.stock_status === 'in_stock' ? 'calc(100% - 18px)' : '2px' }}
                />
              </div>
              <span className="text-sm" style={{ color: '#a1a1aa' }}>In stock</span>
            </label>
          </div>
        </section>

        {/* Description */}
        <section style={sectionStyle}>
          <h2 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: '#71717a' }}>Description</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Description (Bengali)">
              <Textarea value={form.description.bn} onChange={v => set('description.bn', v)} placeholder="পণ্যের বিস্তারিত বিবরণ..." rows={6} />
            </Field>
            <Field label="Description (English)">
              <Textarea value={form.description.en} onChange={v => set('description.en', v)} placeholder="Detailed product description..." rows={6} />
            </Field>
          </div>
        </section>

        {/* Benefits */}
        <section style={sectionStyle}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#71717a' }}>Benefits</h2>
            <button
              type="button"
              onClick={addBenefit}
              className="flex items-center gap-1 text-xs font-medium transition-opacity hover:opacity-70"
              style={{ color: '#C4813A' }}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Add benefit
            </button>
          </div>
          <div className="space-y-2.5">
            {form.benefits.bn.map((_, idx) => (
              <div key={idx} className="flex gap-2 items-center">
                <span className="text-xs w-5 text-right flex-shrink-0" style={{ color: '#52525b' }}>{idx + 1}.</span>
                <input
                  value={form.benefits.bn[idx]}
                  onChange={e => setBenefit('bn', idx, e.target.value)}
                  placeholder="বাংলায় উপকারিতা"
                  className="flex-1 px-3 py-2 rounded-lg text-sm outline-none transition-all"
                  style={inputStyle}
                  onFocus={e => Object.assign(e.target.style, focusStyle)}
                  onBlur={e => Object.assign(e.target.style, blurStyle)}
                />
                <input
                  value={form.benefits.en[idx]}
                  onChange={e => setBenefit('en', idx, e.target.value)}
                  placeholder="English benefit"
                  className="flex-1 px-3 py-2 rounded-lg text-sm outline-none transition-all"
                  style={inputStyle}
                  onFocus={e => Object.assign(e.target.style, focusStyle)}
                  onBlur={e => Object.assign(e.target.style, blurStyle)}
                />
                {form.benefits.bn.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeBenefit(idx)}
                    className="flex-shrink-0 transition-opacity hover:opacity-70"
                    style={{ color: '#f87171' }}
                    aria-label="Remove"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Ingredients & Usage */}
        <section style={sectionStyle}>
          <h2 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: '#71717a' }}>Ingredients & Usage</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Field label="Ingredients (Bengali)">
              <Textarea value={form.ingredients.bn} onChange={v => set('ingredients.bn', v)} placeholder="উপাদান..." rows={3} />
            </Field>
            <Field label="Ingredients (English)">
              <Textarea value={form.ingredients.en} onChange={v => set('ingredients.en', v)} placeholder="Ingredients..." rows={3} />
            </Field>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="How to Use (Bengali)">
              <Textarea value={form.how_to_use.bn} onChange={v => set('how_to_use.bn', v)} placeholder="ব্যবহার পদ্ধতি..." rows={3} />
            </Field>
            <Field label="How to Use (English)">
              <Textarea value={form.how_to_use.en} onChange={v => set('how_to_use.en', v)} placeholder="Usage instructions..." rows={3} />
            </Field>
          </div>
        </section>

        {/* Images */}
        <section style={sectionStyle}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#71717a' }}>Images</h2>
            <button
              type="button"
              onClick={() => set('images', [...form.images, ''])}
              className="flex items-center gap-1 text-xs font-medium transition-opacity hover:opacity-70"
              style={{ color: '#C4813A' }}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Add image
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {form.images.map((img, idx) => (
              <div key={idx} className="relative">
                <ImageUpload
                  value={img}
                  onChange={url => {
                    const imgs = [...form.images]
                    imgs[idx] = url
                    set('images', imgs)
                  }}
                  height="h-44"
                />
                {form.images.length > 1 && (
                  <button
                    type="button"
                    onClick={() => set('images', form.images.filter((_, i) => i !== idx))}
                    className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center transition-opacity hover:opacity-80"
                    style={{ backgroundColor: 'rgba(0,0,0,0.7)', color: '#f87171' }}
                    title="Remove image"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* SEO */}
        <section style={sectionStyle}>
          <h2 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: '#71717a' }}>SEO Settings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Field label="Meta Title (Bengali)">
              <Input value={form.meta_title.bn} onChange={v => set('meta_title.bn', v)} placeholder="SEO শিরোনাম" />
            </Field>
            <Field label="Meta Title (English)">
              <Input value={form.meta_title.en} onChange={v => set('meta_title.en', v)} placeholder="SEO title" />
            </Field>
            <Field label="Meta Description (Bengali)">
              <Textarea value={form.meta_description.bn} onChange={v => set('meta_description.bn', v)} placeholder="SEO বিবরণ..." rows={3} />
            </Field>
            <Field label="Meta Description (English)">
              <Textarea value={form.meta_description.en} onChange={v => set('meta_description.en', v)} placeholder="SEO description..." rows={3} />
            </Field>
          </div>
          <Field label="Keywords (comma separated)" className="max-w-xl">
            <Input value={form.keywords} onChange={v => set('keywords', v)} placeholder="ashwagandha, অশ্বগন্ধা, bengali herbs" />
          </Field>
        </section>

        {/* Submit */}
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
            {saving ? 'Saving…' : mode === 'create' ? 'Create Product' : 'Save Changes'}
          </button>
          <button
            type="button"
            onClick={() => router.push('/admin/products')}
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
