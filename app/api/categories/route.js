import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import Category from '@/lib/db/models/Category'

function auth(req) {
  return req.headers.get('authorization')?.replace('Bearer ', '') === process.env.ADMIN_TOKEN
}

export async function GET() {
  try {
    await connectDB()
    const categories = await Category.find().sort({ createdAt: 1 }).lean()
    return NextResponse.json(categories, {
      headers: { 'Cache-Control': 's-maxage=120, stale-while-revalidate=600' },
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

    if (!data.name?.bn || !data.name?.en || !data.slug) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const category = await Category.create(data)
    return NextResponse.json(category.toJSON(), { status: 201 })
  } catch (err) {
    if (err.code === 11000) return NextResponse.json({ error: 'Slug already exists' }, { status: 409 })
    return NextResponse.json({ error: err.message }, { status: 400 })
  }
}
