/**
 * One-time seed: reads data/products.json + data/categories.json
 * and inserts them into MongoDB.
 *
 * Run: node --env-file=.env.local scripts/seed.js
 */
const path = require('path')
const fs   = require('fs')

const mongoose = require('mongoose')

const MONGODB_URI = process.env.MONGODB_URI
if (!MONGODB_URI) {
  console.error('Set MONGODB_URI in .env.local')
  process.exit(1)
}

const ProductSchema = new mongoose.Schema({
  name: { bn: String, en: String },
  slug: { type: String, unique: true },
  category: String,
  price: Number,
  currency: { type: String, default: 'BDT' },
  weight: String,
  description: { bn: String, en: String },
  benefits: { bn: [String], en: [String] },
  ingredients: { bn: String, en: String },
  how_to_use: { bn: String, en: String },
  images: [String],
  meta_title: { bn: String, en: String },
  meta_description: { bn: String, en: String },
  keywords: [String],
  stock_status: { type: String, default: 'in_stock' },
  featured: { type: Boolean, default: false },
}, { timestamps: true })

const CategorySchema = new mongoose.Schema({
  name: { bn: String, en: String },
  slug: { type: String, unique: true },
  description: { bn: String, en: String },
  image: String,
}, { timestamps: true })

async function seed() {
  await mongoose.connect(MONGODB_URI)
  console.log('Connected to MongoDB')

  const Product  = mongoose.model('Product', ProductSchema)
  const Category = mongoose.model('Category', CategorySchema)

  const products   = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'products.json'), 'utf8'))
  const categories = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'categories.json'), 'utf8'))

  // Upsert by slug so the script is safe to re-run
  for (const cat of categories) {
    const { id, ...rest } = cat
    await Category.findOneAndUpdate({ slug: cat.slug }, rest, { upsert: true, returnDocument: 'after' })
    process.stdout.write(`  category: ${cat.slug}\n`)
  }

  for (const prod of products) {
    const { id, ...rest } = prod
    await Product.findOneAndUpdate({ slug: prod.slug }, rest, { upsert: true, returnDocument: 'after' })
    process.stdout.write(`  product:  ${prod.slug}\n`)
  }

  console.log('\nSeed complete.')
  await mongoose.disconnect()
}

seed().catch(err => {
  console.error(err)
  process.exit(1)
})
