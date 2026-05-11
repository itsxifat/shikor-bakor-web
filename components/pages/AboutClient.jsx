'use client'

import { motion } from 'framer-motion'
import SvgWaveDivider from '@/components/ui/SvgWaveDivider'
import { useLanguage } from '@/lib/context/LanguageContext'

export default function AboutClient() {
  const { t, lang } = useLanguage()

  const values = [
    {
      icon: '🌿',
      title: { bn: 'বিশুদ্ধতা', en: 'Purity' },
      body: { bn: 'প্রতিটি শিকড় প্রাকৃতিক পরিবেশে জন্মানো এবং হাতে বাছাই করা।', en: 'Every root is naturally grown and hand-selected.' },
    },
    {
      icon: '🔬',
      title: { bn: 'বিজ্ঞান', en: 'Science' },
      body: { bn: 'ঐতিহ্যবাহী জ্ঞান ও আধুনিক গবেষণার মেলবন্ধন।', en: 'The union of traditional knowledge and modern research.' },
    },
    {
      icon: '🌍',
      title: { bn: 'পরিবেশ', en: 'Environment' },
      body: { bn: 'টেকসই সংগ্রহ পদ্ধতিতে পরিবেশ রক্ষা।', en: 'Environmental protection through sustainable harvesting.' },
    },
    {
      icon: '🤝',
      title: { bn: 'সম্প্রদায়', en: 'Community' },
      body: { bn: 'স্থানীয় কৃষক ও সংগ্রাহকদের সাথে সরাসরি কাজ।', en: 'Working directly with local farmers and harvesters.' },
    },
  ]

  return (
    <>
      {/* Hero */}
      <section className="bg-forest grain-overlay pt-36 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-forest-light/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-amber-herb/10 blur-3xl" />
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <span className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-amber-pale/80 mb-6">
              শিকড় বাকড়
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6" style={{ lineHeight: '1.2' }}>
              {t.about.heroTitle}
            </h1>
            <p className="text-cream/70 text-lg md:text-xl max-w-xl" style={{ lineHeight: '1.8' }}>
              {t.about.heroSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      <SvgWaveDivider color="#FAF7F0" />

      {/* Mission */}
      <section className="bg-cream grain-overlay py-20 md:py-28">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-amber-herb mb-4">
                {t.about.missionTitle}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-warmBrown mb-6" style={{ lineHeight: '1.3' }}>
                {t.about.missionBody}
              </h2>
              <div className="w-16 h-1 bg-terracotta rounded-full" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p className="text-warmBrown/70 text-base md:text-lg mb-6" style={{ lineHeight: '1.9' }}>
                {lang === 'bn'
                  ? 'আমরা বিশ্বাস করি যে আধুনিক মানুষের সবচেয়ে বড় স্বাস্থ্য সমস্যা হলো প্রকৃতি থেকে বিচ্ছিন্নতা। হাজার বছর ধরে আমাদের পূর্বপুরুষরা যে ভেষজ উদ্ভিদ ব্যবহার করেছেন, সেগুলো এখনও আমাদের মাটিতে জন্মায় — কিন্তু আমরা সেগুলো চিনি না।'
                  : 'We believe that modern people\'s greatest health problem is disconnection from nature. The herbal plants our ancestors used for thousands of years still grow in our soil — but we no longer recognize them.'}
              </p>
              <p className="text-warmBrown/70 text-base md:text-lg" style={{ lineHeight: '1.9' }}>
                {t.about.visionBody}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <SvgWaveDivider color="#2C2316" />

      {/* Values */}
      <section className="bg-warmBrown grain-overlay py-20 md:py-28">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-amber-pale/80 mb-4">
              {lang === 'bn' ? 'আমাদের মূল্যবোধ' : 'Our Values'}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-cream" style={{ lineHeight: '1.3' }}>
              {lang === 'bn' ? 'যা আমাদের চালিত করে' : 'What Drives Us'}
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-forest/20 rounded-2xl p-6 border border-cream/10 hover:border-terracotta/30 transition-colors group"
              >
                <div className="text-3xl mb-4">{val.icon}</div>
                <h3 className="text-lg font-bold text-cream mb-2">{val.title[lang]}</h3>
                <p className="text-cream/60 text-sm" style={{ lineHeight: '1.75' }}>{val.body[lang]}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SvgWaveDivider color="#2D5016" />
    </>
  )
}
