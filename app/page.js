import HeroSection from '@/components/homepage/HeroSection'
import FeaturedProducts from '@/components/homepage/FeaturedProducts'
import BrandStory from '@/components/homepage/BrandStory'
import BenefitsSection from '@/components/homepage/BenefitsSection'
import HowItWorks from '@/components/homepage/HowItWorks'
import NewsletterCTA from '@/components/homepage/NewsletterCTA'
import SvgWaveDivider from '@/components/ui/SvgWaveDivider'
import { getFeaturedProducts } from '@/lib/data/products'

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts(3)

  return (
    <>
      <HeroSection />

      {/* Wave from dark green to cream */}
      <SvgWaveDivider color="#FAF7F0" />

      <FeaturedProducts products={featuredProducts} />

      {/* Wave from cream to dark brown */}
      <SvgWaveDivider color="#2C2316" />

      <BrandStory />

      {/* Wave from dark brown to cream-dark */}
      <SvgWaveDivider color="#F0EAD6" flip />

      <BenefitsSection />

      {/* Wave from cream-dark to forest */}
      <SvgWaveDivider color="#2D5016" />

      <HowItWorks />

      {/* Wave from forest to terracotta */}
      <SvgWaveDivider color="#C4813A" />

      <NewsletterCTA />

      {/* Wave from terracotta to forest (footer) */}
      <SvgWaveDivider color="#2D5016" />
    </>
  )
}
