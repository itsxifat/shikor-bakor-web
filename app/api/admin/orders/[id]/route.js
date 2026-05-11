import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import Order from '@/lib/db/models/Order'
import { sendEmail } from '@/lib/email/sender'
import { orderStatusUpdateTemplate } from '@/lib/email/templates'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

export async function GET(req, { params }) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await connectDB()
  const order = await Order.findById(params.id)
  if (!order) return NextResponse.json({ error: 'Order not found.' }, { status: 404 })

  return NextResponse.json(order.toJSON())
}

export async function PUT(req, { params }) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  await connectDB()

  const order = await Order.findById(params.id)
  if (!order) return NextResponse.json({ error: 'Order not found.' }, { status: 404 })

  const prevStatus = order.status

  if (body.status) order.status = body.status
  if (body.notes !== undefined) order.notes = body.notes

  await order.save()

  // Send status update email if status changed
  if (body.status && body.status !== prevStatus && order.customer?.email) {
    try {
      const { html, text } = orderStatusUpdateTemplate(order.toJSON(), body.status, 'bn')
      await sendEmail({
        to: order.customer.email,
        subject: `অর্ডার আপডেট: ${order.orderNumber}`,
        html,
        text,
      })
    } catch (emailErr) {
      console.error('Status update email failed:', emailErr.message)
    }
  }

  return NextResponse.json(order.toJSON())
}
