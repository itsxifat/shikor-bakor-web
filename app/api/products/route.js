import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import Product from '@/lib/db/models/Product'

function auth(req) {
  return req.headers.get('authorization')?.replace('Bearer ', '') === process.env.ADMIN_TOKEN
}

export async function GET(request) {
  try {
    await connectDB()
    const { searchParams } = new URL(request.url)
    const filter = {}
    const category = searchParams.get('category')
    const featured = searchParams.get('featured')
    const limit    = parseInt(searchParams.get('limit') || '0')

    if (category) filter.category = category
    if (featured === 'true')  filter.featured = true
    if (featured === 'false') filter.featured = false

    let q = Product.find(filter).sort({ createdAt: -1 }).lean()
    if (limit > 0) q = q.limit(limit)

    const products = await q
    return NextResponse.json(products, {
      headers: { 'Cache-Control': 's-maxage=60, stale-while-revalidate=300' },
    })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function POST(request) {
  if (!auth(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    await connectDB()
    const data = await request.json()

    if (!data.name?.bn || !data.name?.en || !data.slug || data.price == null) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const product = await Product.create(data)
    return NextResponse.json(product.toJSON(), { status: 201 })
  } catch (err) {
    if (err.code === 11000) return NextResponse.json({ error: 'Slug already exists' }, { status: 409 })
    return NextResponse.json({ error: err.message }, { status: 400 })
  }
}
