import CategoryFilter from '@/components/products/CategoryFilter'
import SvgWaveDivider from '@/components/ui/SvgWaveDivider'
import { getProducts } from '@/lib/data/products'
import { getCategories } from '@/lib/data/categories'

export const metadata = {
  title: 'সব পণ্য — ভেষজ শিকড়ের সংগ্রহ',
  description: 'শিকড় বাকড়ের সম্পূর্ণ পণ্য সংগ্রহ — অশ্বগন্ধা, শতাবরী, ব্রাহ্মী, আদা, হলুদ। ১০০% প্রাকৃতিক ভেষজ শিকড়।',
}

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()])

  return (
    <>
      {/* Page header */}
      <section className="bg-forest grain-overlay pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-forest-light/20 blur-3xl" />
        </div>
        <div className="container-custom relative z-10 text-center">
          <span className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-amber-pale/80 px-3 py-1 rounded-full border border-amber-pale/20 mb-4">
            শিকড় বাকড়
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-4" style={{ lineHeight: '1.2' }}>
            আমাদের সব পণ্য
          </h1>
          <p className="text-cream/70 text-lg max-w-xl mx-auto" style={{ lineHeight: '1.7' }}>
            বিশুদ্ধ ভেষজ শিকড়ের সম্পূর্ণ সংগ্রহ
          </p>
        </div>
      </section>

      <SvgWaveDivider color="#FAF7F0" />

      <section className="bg-cream grain-overlay py-16 md:py-24">
        <div className="container-custom">
          <CategoryFilter products={products} categories={categories} />
        </div>
      </section>

      <SvgWaveDivider color="#2D5016" />
    </>
  )
}
