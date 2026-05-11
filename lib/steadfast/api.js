// Steadfast Courier API integration
// Base URL: https://portal.steadfast.com.bd/api/v1

import { connectDB } from '@/lib/db/mongodb'
import Settings from '@/lib/db/models/Settings'

const BASE_URL = 'https://portal.steadfast.com.bd/api/v1'

async function getCredentials() {
  await connectDB()
  const settings = await Settings.findOne().lean()
  const { apiKey, secretKey } = settings?.steadfast || {}
  if (!apiKey || !secretKey) {
    throw new Error('Steadfast credentials not configured. Add them in Admin → Settings.')
  }
  return { apiKey, secretKey }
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
    headers: {
      'Content-Type': 'application/json',
      'Api-Key': apiKey,
      'Secret-Key': secretKey,
    },
    body: JSON.stringify({
      invoice,
      recipient_name: recipientName,
      recipient_phone: recipientPhone,
      recipient_address: recipientAddress,
      cod_amount: codAmount,
      note,
    }),
  })

  const data = await res.json()

  if (!res.ok || data.status !== 200) {
    throw new Error(data.message || 'Failed to create Steadfast order')
  }

  return {
    consignmentId: data.consignment?.consignment_id,
    trackingCode: data.consignment?.tracking_code,
  }
}

export async function getSteadfastStatus(invoice) {
  const { apiKey, secretKey } = await getCredentials()

  const res = await fetch(`${BASE_URL}/status_by_invoice/${invoice}`, {
    headers: {
      'Api-Key': apiKey,
      'Secret-Key': secretKey,
    },
  })

  const data = await res.json()

  if (!res.ok || data.status !== 200) {
    throw new Error(data.message || 'Failed to fetch Steadfast status')
  }

  return data
}
