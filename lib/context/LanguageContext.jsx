'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { bn } from '@/lib/translations/bn'
import { en } from '@/lib/translations/en'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('bn')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const stored = localStorage.getItem('sb-lang')
    if (stored === 'bn' || stored === 'en') {
      setLang(stored)
      document.documentElement.lang = stored
    }
  }, [])

  const toggle = () => {
    const next = lang === 'bn' ? 'en' : 'bn'
    setLang(next)
    localStorage.setItem('sb-lang', next)
    document.documentElement.lang = next
  }

  const t = lang === 'bn' ? bn : en

  return (
    <LanguageContext.Provider value={{ lang, toggle, t, mounted }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
