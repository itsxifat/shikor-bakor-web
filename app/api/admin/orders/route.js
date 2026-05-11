import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import Order from '@/lib/db/models/Order'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

export async function GET(req) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const page    = Math.max(1, parseInt(searchParams.get('page')  || '1'))
  const limit   = Math.max(1, parseInt(searchParams.get('limit') || '20'))
  const status  = searchParams.get('status')
  const skip    = (page - 1) * limit

  await connectDB()
  const filter = status && status !== 'all' ? { status } : {}
  const [orders, total] = await Promise.all([
    Order.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Order.countDocuments(filter),
  ])

  return NextResponse.json({
    orders: orders.map(o => ({ ...o, id: o._id.toString(), _id: undefined, __v: undefined })),
    total,
    page,
    pages: Math.ceil(total / limit),
  })
}
