// Fires a real POST to our own webhook endpoint using a real shipped order,
// so the admin can verify the full webhook pipeline is working.
import { NextResponse } from 'next/server'
import connectDB from '@/lib/db/mongodb'
import Order from '@/lib/db/models/Order'
import Settings from '@/lib/db/models/Settings'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

export async function POST(req) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await connectDB()

  const settings = await Settings.findOne().lean()
  const secret = settings?.steadfast?.webhookSecret || ''

  // Build the webhook URL (same origin)
  const reqUrl = new URL(req.url)
  const base   = `${reqUrl.protocol}//${reqUrl.host}`
  const webhookUrl = `${base}/api/webhooks/steadfast${secret ? `?secret=${secret}` : ''}`

  // Find a real shipped order to use — prefer one that has a consignment ID
  const order = await Order.findOne({
    steadfastConsignmentId: { $exists: true, $ne: '' },
    status: { $in: ['shipped', 'processing', 'delivered'] },
  }).sort({ updatedAt: -1 })

  // Use official Steadfast webhook payload format
  const now = new Date().toISOString().replace('T', ' ').substring(0, 19)
  const testPayload = order
    ? {
        notification_type: 'delivery_status',
        consignment_id:    order.steadfastConsignmentId,
        invoice:           order.orderNumber,
        cod_amount:        order.total || 0,
        status:            'in_transit',
        delivery_charge:   0,
        tracking_message:  'Webhook test — status not changed (already shipped)',
        updated_at:        now,
      }
    : {
        notification_type: 'delivery_status',
        consignment_id:    0,
        invoice:           'WEBHOOK_TEST_PING',
        cod_amount:        0,
        status:            'in_transit',
        delivery_charge:   0,
        tracking_message:  'Webhook connectivity test',
        updated_at:        now,
      }

  // Build request headers — include Bearer token if we have an API key configured
  const apiKey = settings?.steadfast?.apiKey || ''
  const reqHeaders = { 'Content-Type': 'application/json' }
  if (apiKey) reqHeaders['Authorization'] = `Bearer ${apiKey}`

  const start = Date.now()
  let responseStatus, responseBody, error

  try {
    const res = await fetch(webhookUrl, {
      method:  'POST',
      headers: reqHeaders,
      body:    JSON.stringify(testPayload),
    })
    responseStatus = res.status
    try { responseBody = await res.json() } catch { responseBody = null }
  } catch (err) {
    error = err.message
  }

  const latencyMs = Date.now() - start
  const ok = responseStatus === 200 && !error

  return NextResponse.json({
    ok,
    latencyMs,
    webhookUrl,
    usedRealOrder:   !!order,
    testOrderNumber: order?.orderNumber || null,
    request:         testPayload,
    response: {
      status: responseStatus,
      body:   responseBody,
    },
    error: error || null,
    note: ok
      ? 'Webhook received the test ping. Rank guard prevents status regression on an already-shipped order.'
      : null,
  })
}
