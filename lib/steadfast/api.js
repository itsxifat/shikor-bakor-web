// Steadfast / Packzy Courier API integration
// Base URL: https://portal.packzy.com/api/v1

import connectDB from '@/lib/db/mongodb'
import Settings from '@/lib/db/models/Settings'

const BASE_URL = 'https://portal.packzy.com/api/v1'

async function getCredentials() {
  await connectDB()
  const settings = await Settings.findOne().lean()
  const { apiKey, secretKey } = settings?.steadfast || {}
  if (!apiKey || !secretKey) {
    throw new Error('Steadfast credentials not configured. Add them in Admin → Settings → Courier.')
  }
  return { apiKey, secretKey }
}

function headers(apiKey, secretKey) {
  return {
    'Content-Type': 'application/json',
    'Api-Key': apiKey,
    'Secret-Key': secretKey,
  }
}

export async function createSteadfastOrder({
  invoice,
  recipientName,
  recipientPhone,
  recipientAddress,
  codAmount,
  note = '',
}) {
  const { apiKey, secretKey } = await getCredentials()

  const res = await fetch(`${BASE_URL}/create_order`, {
    method: 'POST',
    headers: headers(apiKey, secretKey),
    body: JSON.stringify({
      invoice,
      recipient_name:    recipientName,
      recipient_phone:   recipientPhone,
      recipient_address: recipientAddress,
      cod_amount:        codAmount,
      note,
    }),
  })

  const data = await res.json()

  if (!res.ok || data.status !== 200) {
    throw new Error(data.message || `Steadfast error ${res.status}`)
  }

  return {
    consignmentId: data.consignment?.consignment_id,
    trackingCode:  data.consignment?.tracking_code,
  }
}

// Status by invoice number (our order number)
export async function getSteadfastStatus(invoice) {
  const { apiKey, secretKey } = await getCredentials()

  const res = await fetch(`${BASE_URL}/status_by_invoice/${encodeURIComponent(invoice)}`, {
    headers: headers(apiKey, secretKey),
  })

  const data = await res.json()
  if (!res.ok || data.status !== 200) {
    throw new Error(data.message || `Steadfast status error ${res.status}`)
  }
  return data
}

// Status by Steadfast consignment ID
export async function getSteadfastStatusByCid(consignmentId) {
  const { apiKey, secretKey } = await getCredentials()

  const res = await fetch(`${BASE_URL}/status_by_cid/${consignmentId}`, {
    headers: headers(apiKey, secretKey),
  })

  const data = await res.json()
  if (!res.ok || data.status !== 200) {
    throw new Error(data.message || `Steadfast status error ${res.status}`)
  }
  return data
}

export async function getSteadfastBalance() {
  const { apiKey, secretKey } = await getCredentials()

  const res = await fetch(`${BASE_URL}/get_balance`, {
    headers: headers(apiKey, secretKey),
  })

  const data = await res.json()
  if (!res.ok || data.status !== 200) {
    throw new Error(data.message || 'Failed to fetch balance')
  }
  return data.current_balance
}
