import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import Product from '@/lib/db/models/Product'

function auth(req) {
  return req.headers.get('authorization')?.replace('Bearer ', '') === process.env.ADMIN_TOKEN
}

export async function GET(_, { params }) {
  try {
    await connectDB()
    const product = await Product.findOne({ slug: params.slug }).lean()
    if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(product)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function PUT(request, { params }) {
  if (!auth(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    await connectDB()
    const data = await request.json()
    delete data._id

    const product = await Product.findOneAndUpdate(
      { slug: params.slug },
      { $set: data },
      { new: true, runValidators: true }
    )
    if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(product.toJSON())
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 })
  }
}

export async function DELETE(request, { params }) {
  if (!auth(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    await connectDB()
    const result = await Product.findOneAndDelete({ slug: params.slug })
    if (!result) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
