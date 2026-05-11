import { connectDB } from '@/lib/db/mongodb'
import Category from '@/lib/db/models/Category'

function serialize(doc) {
  const obj = { ...doc }
  obj.id = (obj._id ?? obj.id)?.toString()
  delete obj._id
  delete obj.__v
  return obj
}

export async function getCategories() {
  await connectDB()
  return (await Category.find().sort({ createdAt: 1 }).lean()).map(serialize)
}

export async function getCategoryBySlug(slug) {
  await connectDB()
  const doc = await Category.findOne({ slug }).lean()
  return doc ? serialize(doc) : null
}

export async function getCategoryById(id) {
  await connectDB()
  const doc = await Category.findById(id).lean()
  return doc ? serialize(doc) : null
}

export async function countCategories() {
  await connectDB()
  return Category.countDocuments()
}
