import { connectDB } from '@/lib/db/mongodb'
import Product from '@/lib/db/models/Product'

export const dynamic = 'force-dynamic'

export default async function sitemap() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://shikorbakor.com'

  const staticPages = [
    { url: siteUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${siteUrl}/products`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
  ]

  let productPages = []
  try {
    await connectDB()
    const products = await Product.find({ status: 'active' }).select('slug updatedAt').lean()
    productPages = products.map(product => ({
      url: `${siteUrl}/products/${product.slug}`,
      lastModified: new Date(product.updatedAt || Date.now()),
      changeFrequency: 'monthly',
      priority: 0.85,
    }))
  } catch {
    // DB not available at build time — skip product pages
  }

  return [...staticPages, ...productPages]
}
