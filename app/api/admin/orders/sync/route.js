// Manually polls Steadfast for every shipped order's current status.
// Use this as a fallback when webhooks are missed or as a scheduled job.
import { NextResponse } from 'next/server'
import connectDB from '@/lib/db/mongodb'
import Order from '@/lib/db/models/Order'
import { getSteadfastStatus } from '@/lib/steadfast/api'
import { sendEmail } from '@/lib/email/sender'
import { orderStatusUpdateTemplate } from '@/lib/email/templates'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

const STATUS_MAP = {
  // Final states
  delivered:                          'delivered',
  partial_delivered:                   'delivered',
  cancelled:                           'cancelled',
  // Approval-pending = confirmed by courier but balance not settled yet → treat as final
  delivered_approval_pending:          'delivered',
  partial_delivered_approval_pending:  'delivered',
  cancelled_approval_pending:          'cancelled',
  // In-transit states
  in_transit:                          'shipped',
  picked_up:                           'shipped',
  at_dc:                               'shipped',
  // No status change
  in_review:                           null,
  hold:                                null,
  unknown:                             null,
  unknown_approval_pending:            null,
}

const STATUS_MSG = {
  delivered:                         'পণ্য সফলভাবে ডেলিভারি হয়েছে। (sync)',
  partial_delivered:                  'আংশিক ডেলিভারি সম্পন্ন হয়েছে। (sync)',
  cancelled:                          'ডেলিভারি বাতিল হয়েছে। (sync)',
  delivered_approval_pending:         'ডেলিভারি নিশ্চিত — ব্যালেন্স প্রসেসিং চলছে। (sync)',
  partial_delivered_approval_pending: 'আংশিক ডেলিভারি নিশ্চিত — প্রসেসিং চলছে। (sync)',
  cancelled_approval_pending:         'বাতিল নিশ্চিত — ব্যালেন্স প্রসেসিং চলছে। (sync)',
  in_transit:                         'পণ্য পরিবহনে আছে। (sync)',
  picked_up:                          'পণ্য কুরিয়ার থেকে পিক-আপ হয়েছে। (sync)',
  at_dc:                              'পণ্য ডিস্ট্রিবিউশন সেন্টারে আছে। (sync)',
  in_review:                          'অর্ডার রিভিউতে আছে। (sync)',
  hold:                               'পণ্য আপাতত হোল্ডে আছে। (sync)',
  unknown:                            'কুরিয়ার থেকে একটি অজানা আপডেট। (sync)',
  unknown_approval_pending:           'অজানা স্ট্যাটাস — সাপোর্টে যোগাযোগ করুন। (sync)',
}

export async function POST(req) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await connectDB()

  // Find all orders that are shipped but not yet delivered/cancelled
  const orders = await Order.find({
    steadfastConsignmentId: { $exists: true, $ne: '' },
    status: { $in: ['shipped', 'processing'] },
  }).limit(50)  // Steadfast rate limit safety

  if (orders.length === 0) {
    return NextResponse.json({ synced: 0, updated: 0, message: 'No active shipments to sync.' })
  }

  let updated = 0
  let errors  = 0
  const log   = []

  for (const order of orders) {
    try {
      const data = await getSteadfastStatus(order.orderNumber)
      const rawStatus = String(data.delivery_status || data.status || '').toLowerCase()
      const newOrderStatus = STATUS_MAP[rawStatus]

      const entry = { orderNumber: order.orderNumber, steadfastStatus: rawStatus, changed: false }

      // Always record the sync if status changed
      const rank = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']
      const curRank  = rank.indexOf(order.status)
      const nextRank = newOrderStatus ? rank.indexOf(newOrderStatus) : -1

      if (newOrderStatus && (nextRank > curRank || newOrderStatus === 'cancelled') && order.status !== newOrderStatus) {
        const previousStatus = order.status
        order.status = newOrderStatus
        order.deliveryUpdates.push({
          status:    rawStatus,
          message:   STATUS_MSG[rawStatus] || `Steadfast sync: ${rawStatus}`,
          timestamp: new Date(),
        })
        await order.save()

        // Email notification
        try {
          if (order.customer?.email) {
            const { html, text } = orderStatusUpdateTemplate(order.toJSON(), newOrderStatus, 'bn')
            await sendEmail({
              to: order.customer.email,
              subject: `অর্ডার আপডেট: ${order.orderNumber}`,
              html,
              text,
            })
          }
        } catch {}

        updated++
        entry.changed = true
        entry.from = previousStatus
        entry.to   = newOrderStatus
      }

      log.push(entry)
    } catch (err) {
      errors++
      log.push({ orderNumber: order.orderNumber, error: err.message })
    }
  }

  return NextResponse.json({
    synced:  orders.length,
    updated,
    errors,
    log,
  })
}
