import { NextResponse } from 'next/server'
import { readFile } from 'fs/promises'
import path from 'path'
import connectDB from '@/lib/db/mongodb'
import Settings from '@/lib/db/models/Settings'
import Product from '@/lib/db/models/Product'
import Category from '@/lib/db/models/Category'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

export async function POST(req) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await connectDB()
  const settings = await Settings.findOne().lean()
  const { cloudName, apiKey, apiSecret, folder } = settings?.cloudinary || {}

  if (!cloudName || !apiKey || !apiSecret) {
    return NextResponse.json(
      { error: 'Cloudinary credentials not configured. Go to Settings to add them first.' },
      { status: 400 }
    )
  }

  const { v2: cloudinary } = await import('cloudinary')
  cloudinary.config({ cloud_name: cloudName, api_key: apiKey, api_secret: apiSecret })

  let uploaded = 0
  let skipped = 0
  let errors = 0

  const uploadLocalUrl = async (localUrl) => {
    if (!localUrl?.startsWith('/uploads/')) return localUrl
    try {
      const filePath = path.join(process.cwd(), 'public', localUrl)
      const buffer = await readFile(filePath)
      const result = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { folder: folder || 'shikor-bakor', resource_type: 'image' },
          (error, result) => (error ? reject(error) : resolve(result))
        ).end(buffer)
      })
      uploaded++
      return result.secure_url
    } catch {
      errors++
      return localUrl
    }
  }

  // Backup product images
  const products = await Product.find()
  for (const product of products) {
    const hasLocal = product.images.some(img => img?.startsWith('/uploads/'))
    if (!hasLocal) { skipped++; continue }
    const newImages = await Promise.all(product.images.map(img => uploadLocalUrl(img)))
    await Product.findByIdAndUpdate(product._id, { images: newImages })
  }

  // Backup category images
  const categories = await Category.find()
  for (const category of categories) {
    if (!category.image?.startsWith('/uploads/')) { skipped++; continue }
    const newUrl = await uploadLocalUrl(category.image)
    await Category.findByIdAndUpdate(category._id, { image: newUrl })
  }

  return NextResponse.json({ success: true, uploaded, skipped, errors })
}
