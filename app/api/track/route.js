import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import Order from '@/lib/db/models/Order'

export async function GET(req) {
  const { searchParams } = new URL(req.url)
  const q = searchParams.get('q')?.trim()

  if (!q) return NextResponse.json({ error: 'অর্ডার নম্বর দিন।' }, { status: 400 })

  await connectDB()

  const order = await Order.findOne({
    $or: [
      { orderNumber: q.toUpperCase() },
      { 'customer.phone': q },
    ],
  }).lean()

  if (!order) return NextResponse.json({ error: 'অর্ডার পাওয়া যায়নি। নম্বরটি সঠিক কিনা যাচাই করুন।' }, { status: 404 })

  // Return public fields only (no user ID or sensitive data)
  const { _id, __v, user, ...safe } = order
  return NextResponse.json({ ...safe, id: _id.toString() })
}
