'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useLanguage } from '@/lib/context/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  const pathname = usePathname()

  if (pathname.startsWith('/admin')) return null

  return (
    <footer className="bg-forest text-cream relative overflow-hidden">
      {/* Grain overlay */}
      <div className="absolute inset-0 bg-grain opacity-[0.03] pointer-events-none" aria-hidden="true" />

      <div className="container-custom py-16 md:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand column */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt="শিকড় বাকড় আইকন"
                width={44}
                height={44}
                className="w-10 h-10 flex-shrink-0"
                style={{ filter: 'brightness(0) invert(1)' }}
              />
              <Image
                src="/typo.png"
                alt="শিকড় বাকড়"
                width={140}
                height={46}
                className="h-9 w-auto"
                style={{ filter: 'brightness(0) invert(1)' }}
              />
            </div>
            <p className="text-cream/70 text-sm leading-relaxed mb-6" style={{ lineHeight: '1.8' }}>
              {t.footer.tagline}
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              <a
                href="https://facebook.com/shikorbakor"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-cream/10 hover:bg-cream/20 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-cream" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a
                href="https://instagram.com/shikorbakor"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-cream/10 hover:bg-cream/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-cream" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2" className="stroke-cream fill-none"/>
                  <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" className="stroke-cream"/>
                  <circle cx="17.5" cy="6.5" r="1.5" className="fill-cream"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-amber-pale mb-5 text-sm uppercase tracking-widest">
              {t.footer.links.title}
            </h3>
            <ul className="space-y-3">
              {[
                { href: '/', label: t.footer.links.home },
                { href: '/products', label: t.footer.links.products },
                { href: '/about', label: t.footer.links.about },
                { href: '/contact', label: t.footer.links.contact },
              ].map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/70 hover:text-cream transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-terracotta group-hover:w-2 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-amber-pale mb-5 text-sm uppercase tracking-widest">
              {t.footer.contact.title}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <svg className="w-4 h-4 text-terracotta mt-0.5 flex-shrink-0 fill-terracotta" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" fill="none" stroke="currentColor" strokeWidth="2" className="stroke-terracotta fill-none"/>
                  <polyline points="22,6 12,13 2,6" fill="none" stroke="currentColor" strokeWidth="2" className="stroke-terracotta fill-none"/>
                </svg>
                <span className="text-cream/70 text-sm">hello@shikorbakor.com</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-4 h-4 text-terracotta mt-0.5 flex-shrink-0 stroke-terracotta fill-none" viewBox="0 0 24 24" strokeWidth="2" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <span className="text-cream/70 text-sm">+880 1700-000000</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-4 h-4 text-terracotta mt-0.5 flex-shrink-0 stroke-terracotta fill-none" viewBox="0 0 24 24" strokeWidth="2" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span className="text-cream/70 text-sm">ঢাকা, বাংলাদেশ</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-cream/50 text-xs">
            {t.footer.copyright}
          </p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <Link href="/terms-and-conditions" className="text-cream/40 hover:text-cream/70 text-xs transition-colors">
              {t.footer.terms}
            </Link>
            <Link href="/privacy-policy" className="text-cream/40 hover:text-cream/70 text-xs transition-colors">
              {t.footer.privacy}
            </Link>
            <p className="text-cream/40 text-xs flex items-center gap-1">
              {t.footer.madeWith}
              <svg className="w-3 h-3 fill-terracotta" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
