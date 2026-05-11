'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/context/LanguageContext'

const stepIcons = [
  // Select / choose
  <svg key="choose" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7" aria-hidden="true">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>,
  // Package
  <svg key="pack" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7" aria-hidden="true">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
  </svg>,
  // Leaf / nature
  <svg key="leaf" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7" aria-hidden="true">
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
  </svg>,
]

export default function HowItWorks() {
  const { t } = useLanguage()

  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{ backgroundColor: '#2D5016' }}
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(250,247,240,0.04) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(196,129,58,0.08) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="mb-16 text-center max-w-xl mx-auto"
        >
          <span
            className="inline-block text-xs font-semibold tracking-[0.25em] uppercase px-3 py-1 rounded-full border mb-4"
            style={{ color: 'rgba(240,228,176,0.8)', borderColor: 'rgba(240,228,176,0.2)', backgroundColor: 'rgba(240,228,176,0.06)' }}
          >
            {t.howItWorks.sectionLabel}
          </span>
          <h2
            className="font-bold"
            style={{ color: '#FAF7F0', fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', lineHeight: '1.15', letterSpacing: '-0.02em' }}
          >
            {t.howItWorks.title}
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative">
          {/* Connector line on desktop */}
          <div
            className="hidden md:block absolute top-12 left-[calc(16.66%+2rem)] right-[calc(16.66%+2rem)] h-px z-0"
            style={{ background: 'linear-gradient(90deg, rgba(250,247,240,0.1), rgba(196,129,58,0.3), rgba(250,247,240,0.1))' }}
            aria-hidden="true"
          />

          {t.howItWorks.steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="group relative rounded-2xl p-7 flex flex-col items-center text-center transition-all duration-300 hover:translate-y-[-2px]"
              style={{ backgroundColor: 'rgba(250,247,240,0.06)', border: '1px solid rgba(250,247,240,0.1)' }}
            >
              {/* Step badge */}
              <div
                className="relative z-10 w-24 h-24 rounded-full flex flex-col items-center justify-center mb-6 transition-all duration-300 group-hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, rgba(250,247,240,0.12) 0%, rgba(250,247,240,0.06) 100%)',
                  border: '1.5px solid rgba(250,247,240,0.2)',
                }}
              >
                <span
                  className="text-xs font-semibold tracking-widest mb-1"
                  style={{ color: '#C4813A' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div style={{ color: 'rgba(250,247,240,0.7)' }}>
                  {stepIcons[i]}
                </div>
              </div>

              <h3
                className="font-bold mb-3"
                style={{ color: '#FAF7F0', fontSize: '1.1rem', lineHeight: '1.3' }}
              >
                {step.title}
              </h3>
              <p className="text-sm" style={{ color: 'rgba(250,247,240,0.55)', lineHeight: '1.8' }}>
                {step.body}
              </p>

              {/* Bottom terracotta line on hover */}
              <div
                className="mt-6 h-0.5 rounded-full transition-all duration-500 group-hover:w-12 w-0"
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
