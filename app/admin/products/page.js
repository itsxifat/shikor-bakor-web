import ProductListClient from '@/components/admin/ProductListClient'
import { getProducts } from '@/lib/data/products'

export default async function AdminProductsPage() {
  const products = await getProducts()
  return <ProductListClient products={products} />
}
