'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/context/LanguageContext'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
}

const scaleIn = {
  hidden: { scaleX: 0, originX: 0 },
  visible: { scaleX: 1, originX: 0 },
}

export default function BrandStory() {
  const { t } = useLanguage()

  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{ backgroundColor: '#2C2316' }}
    >
      {/* Large decorative background numeral */}
      <div
        className="absolute -right-8 top-1/2 -translate-y-1/2 text-[22rem] font-bold select-none pointer-events-none leading-none"
        style={{ color: 'rgba(250,247,240,0.025)', userSelect: 'none' }}
        aria-hidden="true"
      >
        ১
      </div>

      {/* Subtle top edge */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(250,247,240,0.08), transparent)' }}
        aria-hidden="true"
      />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: main content */}
          <div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.4 }}
              className="mb-5"
            >
              <span
                className="inline-block text-xs font-semibold tracking-[0.25em] uppercase px-3 py-1 rounded-full border"
                style={{ color: '#f0e4b0', borderColor: 'rgba(240,228,176,0.25)', backgroundColor: 'rgba(240,228,176,0.06)' }}
              >
                {t.brandStory.sectionLabel}
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.4, delay: 0.07 }}
              className="font-bold mb-2"
              style={{ color: '#FAF7F0', fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', lineHeight: '1.2', letterSpacing: '-0.02em' }}
            >
              {t.brandStory.title}
            </motion.h2>

            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="w-14 h-0.5 rounded-full my-6"
              style={{ backgroundColor: '#C4813A' }}
            />

            <div className="space-y-4">
              <motion.p
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: 0.1 }}
                className="text-base md:text-lg"
                style={{ lineHeight: '1.9', color: 'rgba(250,247,240,0.75)' }}
              >
                {t.brandStory.body1}
              </motion.p>
              <motion.p
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: 0.18 }}
                className="text-base md:text-lg"
                style={{ lineHeight: '1.9', color: 'rgba(250,247,240,0.75)' }}
              >
                {t.brandStory.body2}
              </motion.p>
            </div>
          </div>

          {/* Right: stats + decorative */}
          <div>
            <div className="grid grid-cols-1 gap-4">
              {[t.brandStory.stat1, t.brandStory.stat2, t.brandStory.stat3].map((stat, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: i * 0.09 }}
                  className="flex items-center gap-6 p-5 rounded-xl"
                  style={{
                    backgroundColor: 'rgba(250,247,240,0.04)',
                    border: '1px solid rgba(250,247,240,0.08)',
                  }}
                >
                  {/* Number */}
                  <div
                    className="flex-shrink-0 text-4xl font-bold min-w-[5rem] text-right"
                    style={{ color: '#C4813A', fontVariantNumeric: 'tabular-nums' }}
                  >
                    {stat.number}
                  </div>
                  {/* Separator */}
                  <div
                    className="w-px self-stretch"
                    style={{ backgroundColor: 'rgba(250,247,240,0.1)' }}
                    aria-hidden="true"
                  />
                  {/* Label */}
                  <div
                    className="text-sm font-medium"
                    style={{ color: 'rgba(250,247,240,0.65)', lineHeight: '1.5' }}
                  >
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Decorative botanical circle */}
            <div className="mt-8 flex justify-center opacity-10" aria-hidden="true">
              <svg viewBox="0 0 200 200" fill="none" className="w-40 h-40">
                <circle cx="100" cy="100" r="90" stroke="#FAF7F0" strokeWidth="1.5" strokeDasharray="8 14"/>
                <circle cx="100" cy="100" r="60" stroke="#FAF7F0" strokeWidth="1" strokeDasharray="5 10"/>
                <circle cx="100" cy="100" r="30" stroke="#C4813A" strokeWidth="1" strokeDasharray="3 8"/>
              </svg>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
