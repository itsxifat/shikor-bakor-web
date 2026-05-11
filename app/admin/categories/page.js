import CategoryListClient from '@/components/admin/CategoryListClient'
import { getCategories } from '@/lib/data/categories'
import { getProducts } from '@/lib/data/products'

export default async function AdminCategoriesPage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()])
  return <CategoryListClient categories={categories} products={products} />
}
