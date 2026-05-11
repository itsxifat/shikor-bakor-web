import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { connectDB } from '@/lib/db/mongodb'
import Order from '@/lib/db/models/Order'

export async function GET(req, { params }) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await connectDB()
  const order = await Order.findById(params.id)
  if (!order) return NextResponse.json({ error: 'Order not found.' }, { status: 404 })

  // Users can only see their own orders; admins can see all
  const isAdmin = session.user.role === 'admin'
  const isOwner = order.user?.toString() === session.user.id

  if (!isAdmin && !isOwner) {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
  }

  return NextResponse.json(order.toJSON())
}
