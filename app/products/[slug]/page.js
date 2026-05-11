import { notFound } from 'next/navigation'
import SvgWaveDivider from '@/components/ui/SvgWaveDivider'
import ProductJsonLd from '@/components/products/ProductJsonLd'
import ProductDetailClient from '@/components/products/ProductDetailClient'
import { getProducts, getProductBySlug } from '@/lib/data/products'

export const revalidate = 60 // ISR — re-generate at most once per minute

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const product = await getProductBySlug(params.slug)
  if (!product) return {}
  return {
    title: product.meta_title?.bn || product.name.bn,
    description: product.meta_description?.bn || '',
    keywords: product.keywords,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.meta_title?.bn || product.name.bn,
      description: product.meta_description?.bn || '',
      type: 'website',
    },
  }
}

export default async function ProductPage({ params }) {
  const [product, allProducts] = await Promise.all([
    getProductBySlug(params.slug),
    getProducts({ category: undefined }),
  ])
  if (!product) notFound()

  const related = allProducts
    .filter(p => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3)

  return (
    <>
      <ProductJsonLd product={product} />
      <ProductDetailClient product={product} related={related} />
    </>
  )
}
