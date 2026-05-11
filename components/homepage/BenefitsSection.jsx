'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/context/LanguageContext'

const icons = {
  leaf: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  ),
}

export default function BenefitsSection() {
  const { t } = useLanguage()

  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{ backgroundColor: '#FAF7F0' }}
    >
      {/* Large decorative background text */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20rem] font-bold select-none pointer-events-none leading-none"
        style={{ color: 'rgba(44,35,22,0.025)', whiteSpace: 'nowrap' }}
        aria-hidden="true"
      >
        শিকড়
      </div>

      <div className="container-custom relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="mb-16 max-w-2xl"
        >
          <span
            className="inline-block text-xs font-semibold tracking-[0.25em] uppercase px-3 py-1 rounded-full border mb-4"
            style={{ color: '#8B6914', borderColor: 'rgba(139,105,20,0.25)', backgroundColor: 'rgba(139,105,20,0.05)' }}
          >
            {t.benefits.sectionLabel}
          </span>
          <h2
            className="font-bold"
            style={{ color: '#2C2316', fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', lineHeight: '1.15', letterSpacing: '-0.02em' }}
          >
            {t.benefits.title}
          </h2>
        </motion.div>

        {/* Benefits — large horizontal rows */}
        <div className="space-y-4">
          {t.benefits.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="group flex items-start gap-6 md:gap-10 p-6 md:p-8 rounded-2xl border transition-all duration-400 hover:shadow-md cursor-default"
              style={{ borderColor: 'rgba(44,35,22,0.08)', backgroundColor: '#FDFAF4' }}
              whileHover={{ borderColor: 'rgba(196,129,58,0.25)', backgroundColor: '#FDFCF7' }}
            >
              {/* Number + icon column */}
              <div className="flex-shrink-0 flex flex-col items-center gap-3">
                <span
                  className="text-5xl md:text-7xl font-bold leading-none"
                  style={{ color: 'rgba(44,35,22,0.08)', fontVariantNumeric: 'tabular-nums' }}
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 group-hover:scale-110"
                  style={{ backgroundColor: 'rgba(45,80,22,0.08)', color: '#2D5016', transition: 'all 0.3s ease' }}
                >
                  {icons[item.icon]}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 pt-1">
                <h3
                  className="font-bold mb-2"
                  style={{ color: '#2C2316', fontSize: '1.2rem', lineHeight: '1.3' }}
                >
                  {item.title}
                </h3>
                <p className="text-sm md:text-base" style={{ color: 'rgba(44,35,22,0.6)', lineHeight: '1.8' }}>
                  {item.body}
                </p>
              </div>

              {/* Right accent line */}
              <div
                className="hidden md:block self-stretch w-1 rounded-full flex-shrink-0 transition-all duration-500 group-hover:opacity-100 opacity-0"
                style={{ backgroundColor: '#C4813A' }}
                aria-hidden="true"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
