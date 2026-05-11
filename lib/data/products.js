import { connectDB } from '@/lib/db/mongodb'
import Product from '@/lib/db/models/Product'

function serialize(doc) {
  const obj = { ...doc }
  obj.id = (obj._id ?? obj.id)?.toString()
  delete obj._id
  delete obj.__v
  return obj
}

export async function getProducts({ category, featured, limit } = {}) {
  await connectDB()
  const filter = {}
  if (category) filter.category = category
  if (featured !== undefined) filter.featured = featured

  let q = Product.find(filter).sort({ createdAt: -1 }).lean()
  if (limit) q = q.limit(limit)

  return (await q).map(serialize)
}

export async function getProductBySlug(slug) {
  await connectDB()
  const doc = await Product.findOne({ slug }).lean()
  return doc ? serialize(doc) : null
}

export async function getProductById(id) {
  await connectDB()
  const doc = await Product.findById(id).lean()
  return doc ? serialize(doc) : null
}

export async function getFeaturedProducts(limit = 3) {
  return getProducts({ featured: true, limit })
}

export async function getProductsByCategory(slug) {
  return getProducts({ category: slug })
}

export async function countProducts()    { await connectDB(); return Product.countDocuments() }
export async function countFeatured()    { await connectDB(); return Product.countDocuments({ featured: true }) }
export async function countOutOfStock()  { await connectDB(); return Product.countDocuments({ stock_status: 'out_of_stock' }) }
