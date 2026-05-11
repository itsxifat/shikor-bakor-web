import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import Discount from '@/lib/db/models/Discount'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

export async function GET(req) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await connectDB()
  const discounts = await Discount.find().sort({ createdAt: -1 }).lean()
  return NextResponse.json(discounts.map(d => ({ ...d, id: d._id.toString(), _id: undefined, __v: undefined })))
}

export async function POST(req) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()

  if (!body.name || !body.type || !body.discountType || body.value === undefined) {
    return NextResponse.json({ error: 'name, type, discountType, and value are required.' }, { status: 400 })
  }

  if (body.code) {
    body.code = body.code.toUpperCase().trim()
  }

  await connectDB()
  const discount = await Discount.create(body)
  return NextResponse.json(discount.toJSON(), { status: 201 })
}
