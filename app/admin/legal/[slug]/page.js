'use client'

import { useState, useEffect, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'

const PAGE_LABELS = {
  'terms-and-conditions': 'Terms & Conditions',
  'privacy-policy': 'Privacy Policy',
}

const inputStyle = {
  backgroundColor: '#1c1c1e',
  border: '1.5px solid #3f3f46',
  color: '#e4e4e7',
}
const focusStyle = { borderColor: '#C4813A' }
const blurStyle  = { borderColor: '#3f3f46' }

const sectionStyle = {
  backgroundColor: '#111113',
  border: '1px solid #27272a',
  borderRadius: '1rem',
  padding: '1.25rem',
}

function Spinner() {
  return (
    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
    </svg>
  )
}

function LangTab({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
      style={active
        ? { backgroundColor: 'rgba(196,129,58,0.15)', color: '#C4813A', border: '1px solid rgba(196,129,58,0.3)' }
        : { backgroundColor: '#1c1c1e', color: '#71717a', border: '1px solid #27272a' }
      }
    >
      {children}
    </button>
  )
}

export default function LegalPageEditor() {
  const { slug } = useParams()
  const router = useRouter()

  const [page, setPage]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving]   = useState(false)
  const [message, setMessage] = useState(null)
  const [lang, setLang]       = useState('en')

  const token = typeof window !== 'undefined' ? localStorage.getItem('sb-admin-token') : ''

  useEffect(() => {
    fetch(`/api/admin/legal/${slug}`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => { if (!r.ok) throw new Error(); return r.json() })
      .then(data => { setPage(data); setLoading(false) })
      .catch(() => {
        setPage({ slug, title: { en: '', bn: '' }, sections: [] })
        setLoading(false)
      })
  }, [slug])

  const flash = (type, text) => {
    setMessage({ type, text })
    setTimeout(() => setMessage(null), 5000)
  }

  const setTitle = (l, val) =>
    setPage(p => ({ ...p, title: { ...p.title, [l]: val } }))

  const setSection = (i, field, l, val) =>
    setPage(p => {
      const sections = p.sections.map((s, idx) => {
        if (idx !== i) return s
        return { ...s, [field]: { ...s[field], [l]: val } }
      })
      return { ...p, sections }
    })

  const addSection = () =>
    setPage(p => ({
      ...p,
      sections: [...p.sections, { title: { en: '', bn: '' }, content: { en: '', bn: '' } }],
    }))

  const removeSection = (i) =>
    setPage(p => ({ ...p, sections: p.sections.filter((_, idx) => idx !== i) }))

  const moveSection = (i, dir) =>
    setPage(p => {
      const sections = [...p.sections]
      const to = i + dir
      if (to < 0 || to >= sections.length) return p;
      [sections[i], sections[to]] = [sections[to], sections[i]]
      return { ...p, sections }
    })

  const handleSave = async () => {
    setSaving(true)
    try {
      const res = await fetch(`/api/admin/legal/${slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ title: page.title, sections: page.sections }),
      })
      res.ok ? flash('success', 'Page saved successfully.') : flash('error', 'Failed to save.')
    } catch {
      flash('error', 'Connection error.')
    }
    setSaving(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#C4813A', borderTopColor: 'transparent' }} />
      </div>
    )
  }

  const pageLabel = PAGE_LABELS[slug] || slug

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button
          type="button"
          onClick={() => router.push('/admin/legal')}
          className="p-2 rounded-xl transition-colors"
          style={{ color: '#71717a', backgroundColor: '#111113', border: '1px solid #27272a' }}
          onMouseEnter={e => e.currentTarget.style.color = '#e4e4e7'}
          onMouseLeave={e => e.currentTarget.style.color = '#71717a'}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <div>
          <h1 className="text-xl font-bold text-white">{pageLabel}</h1>
          <p className="text-sm mt-0.5" style={{ color: '#71717a' }}>Edit content in English and Bengali</p>
        </div>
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

      {/* Language tabs */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-xs font-medium mr-1" style={{ color: '#71717a' }}>Editing language:</span>
        <LangTab active={lang === 'en'} onClick={() => setLang('en')}>English</LangTab>
        <LangTab active={lang === 'bn'} onClick={() => setLang('bn')}>বাংলা</LangTab>
      </div>

      <div className="space-y-4">
        {/* Page title */}
        <section style={sectionStyle}>
          <h2 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#71717a' }}>Page Title</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: '#71717a' }}>English</label>
              <input
                type="text"
                value={page.title?.en || ''}
                onChange={e => setTitle('en', e.target.value)}
                placeholder="Terms & Conditions"
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all"
                style={inputStyle}
                onFocus={e => Object.assign(e.target.style, focusStyle)}
                onBlur={e => Object.assign(e.target.style, blurStyle)}
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: '#71717a' }}>বাংলা</label>
              <input
                type="text"
                value={page.title?.bn || ''}
                onChange={e => setTitle('bn', e.target.value)}
                placeholder="শর্তাবলী"
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all"
                style={inputStyle}
                onFocus={e => Object.assign(e.target.style, focusStyle)}
                onBlur={e => Object.assign(e.target.style, blurStyle)}
              />
            </div>
          </div>
        </section>

        {/* Sections */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#71717a' }}>
              Sections ({page.sections?.length || 0})
            </h2>
          </div>

          {page.sections?.map((section, i) => (
            <section key={i} style={sectionStyle}>
              {/* Section header */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold" style={{ color: '#C4813A' }}>
                  Section {i + 1}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveSection(i, -1)}
                    disabled={i === 0}
                    className="p-1.5 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    style={{ color: '#71717a' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#e4e4e7'}
                    onMouseLeave={e => e.currentTarget.style.color = '#71717a'}
                    title="Move up"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <polyline points="18 15 12 9 6 15"/>
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSection(i, 1)}
                    disabled={i === page.sections.length - 1}
                    className="p-1.5 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    style={{ color: '#71717a' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#e4e4e7'}
                    onMouseLeave={e => e.currentTarget.style.color = '#71717a'}
                    title="Move down"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSection(i)}
                    className="p-1.5 rounded-lg transition-colors ml-1"
                    style={{ color: '#71717a' }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#f87171'; e.currentTarget.style.backgroundColor = 'rgba(248,113,113,0.08)' }}
                    onMouseLeave={e => { e.currentTarget.style.color = '#71717a'; e.currentTarget.style.backgroundColor = 'transparent' }}
                    title="Delete section"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                      <path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                    </svg>
                  </button>
                </div>
              </div>

              {/* Title */}
              <div className="mb-3">
                <label className="block text-xs font-medium mb-1.5" style={{ color: '#71717a' }}>
                  Title ({lang === 'en' ? 'English' : 'বাংলা'})
                </label>
                <input
                  type="text"
                  value={section.title?.[lang] || ''}
                  onChange={e => setSection(i, 'title', lang, e.target.value)}
                  placeholder={lang === 'en' ? 'Section title in English' : 'বাংলায় শিরোনাম'}
                  className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all"
                  style={inputStyle}
                  onFocus={e => Object.assign(e.target.style, focusStyle)}
                  onBlur={e => Object.assign(e.target.style, blurStyle)}
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: '#71717a' }}>
                  Content ({lang === 'en' ? 'English' : 'বাংলা'})
                  <span className="ml-2 font-normal" style={{ color: '#3f3f46' }}>— use blank lines to separate paragraphs</span>
                </label>
                <textarea
                  value={section.content?.[lang] || ''}
                  onChange={e => setSection(i, 'content', lang, e.target.value)}
                  placeholder={lang === 'en' ? 'Section content in English…' : 'বাংলায় বিষয়বস্তু লিখুন…'}
                  rows={6}
                  className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all resize-y"
                  style={{ ...inputStyle, lineHeight: '1.7' }}
                  onFocus={e => Object.assign(e.target.style, focusStyle)}
                  onBlur={e => Object.assign(e.target.style, blurStyle)}
                />
              </div>
            </section>
          ))}

          {/* Add section */}
          <button
            type="button"
            onClick={addSection}
            className="w-full py-3 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2"
            style={{ backgroundColor: '#111113', border: '1.5px dashed #3f3f46', color: '#71717a' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#C4813A'; e.currentTarget.style.color = '#C4813A' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#3f3f46'; e.currentTarget.style.color = '#71717a' }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add Section
          </button>
        </div>

        {/* Save */}
        <div className="flex items-center justify-between pt-2 pb-4">
          <p className="text-xs" style={{ color: '#3f3f46' }}>
            Changes will be reflected on the public page immediately after saving.
          </p>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-80 disabled:opacity-50"
            style={{ backgroundColor: '#C4813A' }}
          >
            {saving ? <Spinner /> : null}
            {saving ? 'Saving…' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  )
}
