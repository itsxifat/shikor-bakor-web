import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import Order from '@/lib/db/models/Order'
import { createSteadfastOrder } from '@/lib/steadfast/api'
import { sendEmail } from '@/lib/email/sender'
import { orderShippedTemplate } from '@/lib/email/templates'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

export async function POST(req, { params }) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await connectDB()
  const order = await Order.findById(params.id)
  if (!order) return NextResponse.json({ error: 'Order not found.' }, { status: 404 })

  if (order.steadfastConsignmentId) {
    return NextResponse.json({ error: 'Shipment already created for this order.' }, { status: 400 })
  }

  try {
    const { consignmentId, trackingCode } = await createSteadfastOrder({
      invoice:          order.orderNumber,
      recipientName:    order.shippingAddress?.name || order.customer?.name,
      recipientPhone:   order.shippingAddress?.phone || order.customer?.phone,
      recipientAddress: `${order.shippingAddress?.address}, ${order.shippingAddress?.city}, ${order.shippingAddress?.district}`,
      codAmount:        order.total,
      note:             order.notes || '',
    })

    order.steadfastConsignmentId = consignmentId
    order.steadfastTrackingCode  = trackingCode
    order.status = 'shipped'
    order.deliveryUpdates.push({
      status:    'shipped',
      message:   'পণ্য Steadfast-এ পাঠানো হয়েছে।',
      timestamp: new Date(),
    })
    await order.save()

    // Send shipped email
    try {
      if (order.customer?.email) {
        const { html, text } = orderShippedTemplate(order.toJSON(), trackingCode, 'bn')
        await sendEmail({
          to: order.customer.email,
          subject: `পণ্য পাঠানো হয়েছে: ${order.orderNumber}`,
          html,
          text,
        })
      }
    } catch (emailErr) {
      console.error('Shipped email failed:', emailErr.message)
    }

    return NextResponse.json({ success: true, consignmentId, trackingCode, order: order.toJSON() })
  } catch (err) {
    console.error('Steadfast create order error:', err)
    return NextResponse.json({ error: err.message || 'Failed to create shipment.' }, { status: 500 })
  }
}
