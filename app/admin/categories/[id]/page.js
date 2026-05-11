import { notFound } from 'next/navigation'
import CategoryForm from '@/components/admin/CategoryForm'
import { getCategoryById } from '@/lib/data/categories'

export default async function EditCategoryPage({ params }) {
  const category = await getCategoryById(params.id)
  if (!category) notFound()
  return <CategoryForm category={category} mode="edit" />
}
