'use client'

import { useRef, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/lib/context/LanguageContext'

export default function HeroSection() {
  const { t } = useLanguage()
  const containerRef = useRef(null)

  useEffect(() => {
    let ctx

    const initGsap = async () => {
      const { default: gsap } = await import('gsap')
      if (!containerRef.current) return

      ctx = gsap.context(() => {
        gsap.set('.hero-line-1', { opacity: 0, y: 40 })
        gsap.set('.hero-line-2', { opacity: 0, y: 40 })
        gsap.set('.hero-subtitle', { opacity: 0, y: 20 })
        gsap.set('.hero-ctas', { opacity: 0, y: 16 })
        gsap.set('.hero-illustration', { opacity: 0, scale: 0.97 })

        const tl = gsap.timeline({ delay: 0.05 })

        tl.to('.hero-illustration', { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' })
          .to('.hero-line-1', { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }, '-=0.3')
          .to('.hero-line-2', { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }, '-=0.22')
          .to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' }, '-=0.15')
          .to('.hero-ctas', { opacity: 1, y: 0, duration: 0.25, ease: 'back.out(1.2)' }, '-=0.1')
      }, containerRef)
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    initGsap()
    return () => ctx && ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: '#2D5016' }}
    >
      {/* Atmospheric glow */}
      <div
        className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,105,20,0.12) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(196,129,58,0.08) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="container-custom w-full py-24 md:py-0">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-8 min-h-screen md:min-h-0 md:py-28">

          {/* Text content — 55% */}
          <div className="w-full md:w-[55%]">

            {/* Headline */}
            <h1 className="mb-6">
              <span
                className="hero-line-1 block font-bold"
                style={{ color: '#FAF7F0', fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: '1.05', letterSpacing: '-0.02em' }}
              >
                {t.hero.headline1}
              </span>
              <span
                className="hero-line-2 block font-bold"
                style={{ color: '#C4813A', fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: '1.1', letterSpacing: '-0.02em' }}
              >
                {t.hero.headline2}
              </span>
            </h1>

            {/* Divider */}
            <div
              className="w-12 h-px mb-6"
              style={{ backgroundColor: 'rgba(250,247,240,0.2)' }}
              aria-hidden="true"
            />

            <p
              className="hero-subtitle text-base md:text-lg mb-10 max-w-lg"
              style={{ lineHeight: '1.85', color: 'rgba(250,247,240,0.7)' }}
            >
              {t.hero.subtitle}
            </p>

            {/* CTAs */}
            <div className="hero-ctas flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 font-semibold rounded-full transition-all duration-300 hover:opacity-90 hover:shadow-2xl active:scale-95 shadow-lg"
                style={{ backgroundColor: '#C4813A', color: '#FAF7F0' }}
              >
                {t.hero.cta}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-3.5 font-semibold rounded-full transition-all duration-300 hover:bg-white/10 active:scale-95"
                style={{ border: '1.5px solid rgba(250,247,240,0.3)', color: '#FAF7F0' }}
              >
                {t.hero.ctaSecondary}
              </Link>
            </div>
          </div>

          {/* Hero image — 45% */}
          <div className="hero-illustration w-full md:w-[45%] flex items-center justify-center relative">
            <div className="relative w-full max-w-xs md:max-w-sm lg:max-w-md">
              {/* Glow behind image */}
              <div
                className="absolute inset-0 blur-3xl scale-90 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(196,129,58,0.2) 0%, transparent 70%)' }}
                aria-hidden="true"
              />
              {/* Organic blob frame */}
              <div
                className="relative overflow-hidden"
                style={{ borderRadius: '62% 38% 46% 54% / 60% 44% 56% 40%' }}
              >
                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/6/60/Bombax_ceiba001.JPG"
                  alt="শিমুল গাছের শিকড় — Shimul tree root"
                  width={520}
                  height={620}
                  priority
                  className="w-full h-full object-cover"
                  style={{ aspectRatio: '520/620' }}
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
