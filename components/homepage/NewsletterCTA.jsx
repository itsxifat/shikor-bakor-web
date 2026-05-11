'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/context/LanguageContext'

export default function NewsletterCTA() {
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail('')
    }
  }

  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: '#C4813A' }}
    >
      {/* Background botanical silhouette */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <svg
          className="absolute -right-16 -top-16 w-[480px] h-[480px] opacity-[0.06]"
          viewBox="0 0 300 340" fill="none"
        >
          <path d="M150 330C150 330 145 285 138 260C131 235 128 205 133 180C138 155 150 138 150 138" stroke="#FAF7F0" strokeWidth="6" strokeLinecap="round"/>
          <path d="M138 260C120 250 96 245 70 235" stroke="#FAF7F0" strokeWidth="4.5" strokeLinecap="round"/>
          <path d="M134 220C160 205 180 195 200 180" stroke="#FAF7F0" strokeWidth="4.5" strokeLinecap="round"/>
          <path d="M150 138C150 112 153 87 150 62C147 37 145 20 150 5" stroke="#FAF7F0" strokeWidth="5" strokeLinecap="round"/>
          <path d="M145 100C126 80 106 70 88 55" stroke="#FAF7F0" strokeWidth="3.5" strokeLinecap="round"/>
          <path d="M148 75C170 60 190 50 210 35" stroke="#FAF7F0" strokeWidth="3.5" strokeLinecap="round"/>
          <circle cx="150" cy="5" r="12" fill="#FAF7F0" opacity="0.5"/>
          <ellipse cx="88" cy="55" rx="24" ry="15" fill="#FAF7F0" opacity="0.25" transform="rotate(-30 88 55)"/>
          <ellipse cx="210" cy="35" rx="24" ry="15" fill="#FAF7F0" opacity="0.25" transform="rotate(25 210 35)"/>
        </svg>
        <svg
          className="absolute -left-10 bottom-0 w-64 h-64 opacity-[0.05]"
          viewBox="0 0 200 240" fill="none"
        >
          <path d="M100 230C100 230 97 190 93 173C89 157 88 137 91 120C93 103 100 92 100 92" stroke="#FAF7F0" strokeWidth="4" strokeLinecap="round"/>
          <path d="M93 173C80 167 64 163 46 157" stroke="#FAF7F0" strokeWidth="3" strokeLinecap="round"/>
          <path d="M91 147C107 137 120 130 133 120" stroke="#FAF7F0" strokeWidth="3" strokeLinecap="round"/>
          <circle cx="100" cy="4" r="8" fill="#FAF7F0" opacity="0.4"/>
        </svg>
      </div>

      <div className="container-custom relative z-10 py-20 md:py-28">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center gap-10 md:gap-16">

            {/* Text side */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="md:flex-1"
            >
              <span
                className="inline-block text-xs font-semibold tracking-[0.25em] uppercase px-3 py-1 rounded-full border mb-5"
                style={{ color: 'rgba(250,247,240,0.85)', borderColor: 'rgba(250,247,240,0.25)', backgroundColor: 'rgba(250,247,240,0.1)' }}
              >
                {t.cta.label ?? 'সংযুক্ত থাকুন'}
              </span>
              <h2
                className="font-bold"
                style={{ color: '#FAF7F0', fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', lineHeight: '1.2', letterSpacing: '-0.02em' }}
              >
                {t.cta.title}
              </h2>
              <p className="mt-4 text-sm md:text-base" style={{ color: 'rgba(250,247,240,0.75)', lineHeight: '1.8' }}>
                {t.cta.subtitle}
              </p>
            </motion.div>

            {/* Form side */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="md:flex-1"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="text-center py-8 px-6 rounded-2xl"
                  style={{ backgroundColor: 'rgba(250,247,240,0.15)', border: '1px solid rgba(250,247,240,0.2)' }}
                >
                  <div className="text-3xl mb-3" aria-hidden="true">✓</div>
                  <p className="font-semibold" style={{ color: '#FAF7F0' }}>{t.cta.success}</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.cta.placeholder}
                      required
                      className="w-full px-5 py-4 rounded-xl transition-all outline-none focus:ring-2"
                      style={{
                        backgroundColor: 'rgba(250,247,240,0.15)',
                        border: '1.5px solid rgba(250,247,240,0.25)',
                        color: '#FAF7F0',
                        '--tw-ring-color': 'rgba(250,247,240,0.4)',
                      }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full px-6 py-4 font-semibold rounded-xl transition-all duration-300 hover:opacity-90 active:scale-[0.98] flex items-center justify-center gap-2"
                    style={{ backgroundColor: '#2D5016', color: '#FAF7F0' }}
                  >
                    {t.cta.button}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                  <p className="text-center text-xs" style={{ color: 'rgba(250,247,240,0.45)' }}>
                    {t.cta.privacyNote ?? 'আমরা কখনো স্প্যাম পাঠাই না।'}
                  </p>
                </form>
              )}
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  )
}
