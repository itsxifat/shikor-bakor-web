import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import Discount from '@/lib/db/models/Discount'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

export async function GET(req, { params }) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await connectDB()
  const discount = await Discount.findById(params.id)
  if (!discount) return NextResponse.json({ error: 'Not found.' }, { status: 404 })

  return NextResponse.json(discount.toJSON())
}

export async function PUT(req, { params }) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  if (body.code) body.code = body.code.toUpperCase().trim()

  await connectDB()
  const discount = await Discount.findByIdAndUpdate(params.id, { $set: body }, { new: true })
  if (!discount) return NextResponse.json({ error: 'Not found.' }, { status: 404 })

  return NextResponse.json(discount.toJSON())
}

export async function DELETE(req, { params }) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await connectDB()
  const discount = await Discount.findByIdAndDelete(params.id)
  if (!discount) return NextResponse.json({ error: 'Not found.' }, { status: 404 })

  return NextResponse.json({ success: true })
}
