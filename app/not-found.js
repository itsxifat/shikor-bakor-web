'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/context/LanguageContext'

export default function NotFound() {
  const { t } = useLanguage()

  return (
    <section className="min-h-screen bg-forest grain-overlay flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-forest-light/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-amber-herb/10 blur-3xl" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center relative z-10 px-4"
      >
        <div className="text-8xl md:text-9xl font-bold text-terracotta/30 mb-4" aria-hidden="true">
          {t.notFound.title}
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-cream mb-4">
          {t.notFound.heading}
        </h1>
        <p className="text-cream/60 mb-8 max-w-sm mx-auto" style={{ lineHeight: '1.7' }}>
          {t.notFound.body}
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-terracotta text-cream font-semibold rounded-full transition-all duration-300 hover:bg-terracotta-dark active:scale-95 shadow-md"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          {t.notFound.backHome}
        </Link>
      </motion.div>
    </section>
  )
}
