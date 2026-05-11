import { notFound } from 'next/navigation'
import ProductForm from '@/components/admin/ProductForm'
import { getProductById } from '@/lib/data/products'
import { getCategories } from '@/lib/data/categories'

export default async function EditProductPage({ params }) {
  const [product, categories] = await Promise.all([
    getProductById(params.id),
    getCategories(),
  ])
  if (!product) notFound()
  return <ProductForm product={product} categories={categories} mode="edit" />
}
