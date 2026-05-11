'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import SvgWaveDivider from '@/components/ui/SvgWaveDivider'
import { useLanguage } from '@/lib/context/LanguageContext'

export default function ContactClient() {
  const { t, lang } = useLanguage()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    setSubmitted(true)
    setLoading(false)
  }

  return (
    <>
      <section className="bg-forest grain-overlay pt-36 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-forest-light/20 blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-amber-pale/80 mb-4">
              {lang === 'bn' ? 'আমাদের সাথে কথা বলুন' : 'Talk to Us'}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-cream mb-3" style={{ lineHeight: '1.2' }}>
              {t.contact.pageTitle}
            </h1>
            <p className="text-cream/70 text-lg">{t.contact.subtitle}</p>
          </motion.div>
        </div>
      </section>

      <SvgWaveDivider color="#FAF7F0" />

      <section className="bg-cream grain-overlay py-20 md:py-28">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h2 className="text-2xl font-bold text-warmBrown mb-2">
                  {lang === 'bn' ? 'যোগাযোগের তথ্য' : 'Contact Information'}
                </h2>
                <div className="w-10 h-0.5 bg-terracotta rounded-full" />
              </div>

              {[
                { icon: '✉️', label: 'Email', value: 'hello@shikorbakor.com' },
                { icon: '📞', label: lang === 'bn' ? 'ফোন' : 'Phone', value: '+880 1700-000000' },
                { icon: '📍', label: lang === 'bn' ? 'ঠিকানা' : 'Address', value: lang === 'bn' ? 'ঢাকা, বাংলাদেশ' : 'Dhaka, Bangladesh' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <span className="text-xl mt-0.5">{item.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-warmBrown/50 uppercase tracking-wider mb-1">{item.label}</p>
                    <p className="text-warmBrown font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-3"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-forest/5 border border-forest/20 rounded-2xl p-10 text-center"
                >
                  <div className="text-4xl mb-4">🌿</div>
                  <p className="text-forest font-semibold text-lg">{t.contact.successMessage}</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {[
                    { name: 'name', label: t.contact.nameLabel, placeholder: t.contact.namePlaceholder, type: 'text' },
                    { name: 'email', label: t.contact.emailLabel, placeholder: t.contact.emailPlaceholder, type: 'email' },
                  ].map(field => (
                    <div key={field.name}>
                      <label htmlFor={field.name} className="block text-sm font-medium text-warmBrown mb-2">
                        {field.label}
                      </label>
                      <input
                        id={field.name}
                        name={field.name}
                        type={field.type}
                        value={form[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-cream-deeper bg-cream text-warmBrown placeholder-warmBrown/40 focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest/40 transition-all"
                      />
                    </div>
                  ))}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-warmBrown mb-2">
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder={t.contact.messagePlaceholder}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-cream-deeper bg-cream text-warmBrown placeholder-warmBrown/40 focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest/40 transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto px-8 py-3.5 bg-terracotta text-cream font-semibold rounded-full hover:bg-terracotta-dark transition-all duration-300 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed shadow-md"
                  >
                    {loading ? (lang === 'bn' ? 'পাঠানো হচ্ছে...' : 'Sending...') : t.contact.submitButton}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <SvgWaveDivider color="#2D5016" />
    </>
  )
}
