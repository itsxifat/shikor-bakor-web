import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import Order from '@/lib/db/models/Order'
import { sendEmail } from '@/lib/email/sender'
import { orderStatusUpdateTemplate } from '@/lib/email/templates'

// Status mapping from Steadfast → our statuses
const steadfastStatusMap = {
  'delivered':  'delivered',
  'cancelled':  'cancelled',
  'returned':   'cancelled',
  'partial_delivered': 'delivered',
}

export async function POST(req) {
  try {
    const body = await req.json()
    const { consignment_id, delivery_status, status_message } = body

    if (!consignment_id) {
      return NextResponse.json({ error: 'Missing consignment_id' }, { status: 400 })
    }

    await connectDB()
    const order = await Order.findOne({ steadfastConsignmentId: String(consignment_id) })

    if (!order) {
      // Not our order — return 200 to acknowledge
      return NextResponse.json({ received: true })
    }

    // Append delivery update
    order.deliveryUpdates.push({
      status:    delivery_status || 'update',
      message:   status_message || delivery_status || 'Steadfast update',
      timestamp: new Date(),
    })

    // Update order status if it maps to one of ours
    const mappedStatus = steadfastStatusMap[delivery_status]
    if (mappedStatus && order.status !== mappedStatus) {
      order.status = mappedStatus

      // Send notification email
      try {
        if (order.customer?.email) {
          const { html, text } = orderStatusUpdateTemplate(order.toJSON(), mappedStatus, 'bn')
          await sendEmail({
            to: order.customer.email,
            subject: `অর্ডার আপডেট: ${order.orderNumber}`,
            html,
            text,
          })
        }
      } catch (emailErr) {
        console.error('Steadfast webhook email failed:', emailErr.message)
      }
    }

    await order.save()
    return NextResponse.json({ received: true })
  } catch (err) {
    console.error('Steadfast webhook error:', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
