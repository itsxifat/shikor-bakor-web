import ProductForm from '@/components/admin/ProductForm'
import { getCategories } from '@/lib/data/categories'

export default async function NewProductPage() {
  const categories = await getCategories()
  return <ProductForm categories={categories} mode="create" />
}
