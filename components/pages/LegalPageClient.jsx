'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '@/lib/context/LanguageContext'

function formatContent(text) {
  if (!text) return null
  return text.split('\n').map((line, i) =>
    line.trim() === ''
      ? <br key={i} />
      : <p key={i} className="mb-3 last:mb-0">{line}</p>
  )
}

export default function LegalPageClient({ slug }) {
  const { lang, t } = useLanguage()
  const [page, setPage] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    setLoading(true)
    fetch(`/api/legal/${slug}`)
      .then(r => { if (!r.ok) throw new Error(); return r.json() })
      .then(data => { setPage(data); setLoading(false) })
      .catch(() => { setError(true); setLoading(false) })
  }, [slug])

  const lastUpdated = page?.lastUpdated
    ? new Date(page.lastUpdated).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', {
        year: 'numeric', month: 'long', day: 'numeric',
      })
    : null

  if (loading) {
    return (
      <main className="min-h-screen bg-cream flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin border-forest" />
      </main>
    )
  }

  if (error || !page) {
    return (
      <main className="min-h-screen bg-cream flex items-center justify-center">
        <p className="text-forest/60">{t.notFound?.body || 'Page not found.'}</p>
      </main>
    )
  }

  const title = page.title?.[lang] || page.title?.en || ''

  return (
    <main className="min-h-screen bg-cream">
      {/* Header */}
      <section className="bg-forest text-cream pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-[0.04] pointer-events-none" aria-hidden="true" />
        <div className="container-custom relative z-10 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">{title}</h1>
          {lastUpdated && (
            <p className="text-cream/60 text-sm">
              {lang === 'bn' ? 'সর্বশেষ আপডেট:' : 'Last updated:'} {lastUpdated}
            </p>
          )}
        </div>
      </section>

      {/* Content */}
      <div className="container-custom max-w-3xl py-12 md:py-16">
        {page.sections?.length > 0 ? (
          <div className="space-y-10">
            {page.sections.map((section, i) => (
              <article key={section._id || i}>
                <h2 className="text-xl font-semibold text-forest mb-4 flex items-start gap-3">
                  <span
                    className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-cream mt-0.5"
                    style={{ backgroundColor: '#2D5016' }}
                  >
                    {i + 1}
                  </span>
                  {section.title?.[lang] || section.title?.en}
                </h2>
                <div
                  className="text-forest/80 leading-relaxed text-sm md:text-base pl-10"
                  style={{ lineHeight: '1.85' }}
                >
                  {formatContent(section.content?.[lang] || section.content?.en)}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-forest/50 text-center py-16">No content available.</p>
        )}
      </div>
    </main>
  )
}
