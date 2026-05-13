import { NextResponse } from 'next/server'
import connectDB from '@/lib/db/mongodb'
import Order from '@/lib/db/models/Order'
import Settings from '@/lib/db/models/Settings'
import { sendEmail } from '@/lib/email/sender'
import { orderStatusUpdateTemplate } from '@/lib/email/templates'

// Steadfast delivery status → our order status
// null  = log the update but do not change order.status
// (undefined key = unknown status, also no change)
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
  pending:                             null,
  in_review:                           null,
  hold:                                null,
  unknown:                             null,
  unknown_approval_pending:            null,
}

// Bengali messages shown in the delivery timeline
const STATUS_MSG = {
  delivered:                         'পণ্য সফলভাবে ডেলিভারি হয়েছে।',
  partial_delivered:                  'আংশিক ডেলিভারি সম্পন্ন হয়েছে।',
  cancelled:                          'ডেলিভারি বাতিল হয়েছে।',
  delivered_approval_pending:         'ডেলিভারি নিশ্চিত — ব্যালেন্স প্রসেসিং চলছে।',
  partial_delivered_approval_pending: 'আংশিক ডেলিভারি নিশ্চিত — প্রসেসিং চলছে।',
  cancelled_approval_pending:         'বাতিল নিশ্চিত — ব্যালেন্স প্রসেসিং চলছে।',
  in_transit:                         'পণ্য পরিবহনে আছে।',
  picked_up:                          'পণ্য কুরিয়ার থেকে পিক-আপ হয়েছে।',
  at_dc:                              'পণ্য ডিস্ট্রিবিউশন সেন্টারে আছে।',
  pending:                            'অর্ডার পেন্ডিং আছে।',
  in_review:                          'অর্ডার রিভিউতে আছে।',
  hold:                               'পণ্য আপাতত হোল্ডে আছে।',
  unknown:                            'কুরিয়ার থেকে একটি অজানা আপডেট।',
  unknown_approval_pending:           'অজানা স্ট্যাটাস — সাপোর্টে যোগাযোগ করুন।',
}

// Parse the official Steadfast webhook payload format.
// Handles both notification types: delivery_status and tracking_update.
function extractFields(body) {
  return {
    notificationType: String(body.notification_type || 'delivery_status').toLowerCase(),
    // consignment_id is an integer in the official payload
    consignmentId:    String(body.consignment_id || body.consignmentId || body.id || ''),
    // invoice = our order number (fallback lookup key)
    invoice:          String(body.invoice || ''),
    // Official field is "status" (may be capitalized e.g. "Delivered")
    deliveryStatus:   String(body.status || body.delivery_status || body.deliveryStatus || '').toLowerCase(),
    // Official field is "tracking_message"
    trackingMessage:  String(body.tracking_message || body.status_title || body.status_message || body.message || ''),
    trackingCode:     String(body.tracking_code || body.trackingCode || ''),
    // Timestamp from the payload (fallback to now)
    updatedAt:        body.updated_at ? new Date(body.updated_at) : new Date(),
  }
}

export async function POST(req) {
  try {
    await connectDB()

    // ── 1. Auth verification ───────────────────────────────────────────────
    const settings = await Settings.findOne().lean()
    const webhookSecret = settings?.steadfast?.webhookSecret
    const apiKey        = settings?.steadfast?.apiKey

    // Accept: our custom secret OR official Bearer api_key auth
    const url          = new URL(req.url)
    const qSecret      = url.searchParams.get('secret')
    const hSecret      = req.headers.get('x-webhook-secret') || req.headers.get('x-steadfast-secret')
    const bearerToken  = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '')

    const secretOk = !webhookSecret || qSecret === webhookSecret || hSecret === webhookSecret
    const bearerOk = apiKey && bearerToken === apiKey

    if (!secretOk && !bearerOk) {
      console.warn('Steadfast webhook: invalid auth')
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // ── 2. Parse payload ───────────────────────────────────────────────────
    let body
    try { body = await req.json() } catch {
      return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
    }

    const { notificationType, consignmentId, invoice, deliveryStatus, trackingMessage, trackingCode, updatedAt } = extractFields(body)

    if (!consignmentId && !invoice) {
      return NextResponse.json({ error: 'Missing consignment_id or invoice' }, { status: 400 })
    }

    // ── 3. Find order — by consignmentId first, then by invoice/orderNumber ─
    let order = consignmentId
      ? await Order.findOne({ steadfastConsignmentId: consignmentId })
      : null

    if (!order && invoice) {
      order = await Order.findOne({ orderNumber: invoice })
    }

    if (!order) {
      return NextResponse.json({ received: true, matched: false })
    }

    // Backfill consignment ID if found via invoice lookup
    if (consignmentId && !order.steadfastConsignmentId) {
      order.steadfastConsignmentId = consignmentId
    }
    if (trackingCode && !order.steadfastTrackingCode) {
      order.steadfastTrackingCode = trackingCode
    }

    // ── 4. Handle tracking_update — log only, no status change ────────────
    if (notificationType === 'tracking_update') {
      order.deliveryUpdates.push({
        status:    'tracking',
        message:   trackingMessage || 'ট্র্যাকিং আপডেট পাওয়া গেছে।',
        timestamp: updatedAt,
      })
      await order.save()
      console.log(`Steadfast webhook: tracking_update for order ${order.orderNumber}`)
      return NextResponse.json({ received: true, matched: true, orderNumber: order.orderNumber, type: 'tracking_update' })
    }

    // ── 5. Append delivery status update ──────────────────────────────────
    const message = trackingMessage || STATUS_MSG[deliveryStatus] || `Steadfast: ${deliveryStatus}`
    order.deliveryUpdates.push({
      status:    deliveryStatus,
      message,
      timestamp: updatedAt,
    })

    // ── 6. Map to our order status ─────────────────────────────────────────
    const newStatus    = STATUS_MAP[deliveryStatus]  // undefined = unknown key, null = known but no-op
    const previousStatus = order.status
    let statusChanged  = false

    if (newStatus && order.status !== newStatus) {
      // Only advance status — never roll back (e.g. don't go delivered → shipped)
      const rank     = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']
      const curRank  = rank.indexOf(order.status)
      const nextRank = rank.indexOf(newStatus)

      if (nextRank > curRank || newStatus === 'cancelled') {
        order.status  = newStatus
        statusChanged = true
      }
    }

    await order.save()

    // ── 7. Email notification on meaningful status change ──────────────────
    if (statusChanged && order.customer?.email) {
      try {
        const { html, text } = orderStatusUpdateTemplate(order.toJSON(), order.status, 'bn')
        await sendEmail({
          to:      order.customer.email,
          subject: `অর্ডার আপডেট: ${order.orderNumber}`,
          html,
          text,
        })
      } catch (emailErr) {
        console.error('Steadfast webhook email failed:', emailErr.message)
      }
    }

    console.log(`Steadfast webhook: order ${order.orderNumber} → ${deliveryStatus}${statusChanged ? ` (status: ${previousStatus} → ${order.status})` : ''}`)

    return NextResponse.json({
      received:       true,
      matched:        true,
      orderNumber:    order.orderNumber,
      deliveryStatus,
      statusChanged,
      newOrderStatus: order.status,
    })
  } catch (err) {
    console.error('Steadfast webhook error:', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
