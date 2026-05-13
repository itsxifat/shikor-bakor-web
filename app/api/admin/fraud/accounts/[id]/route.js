import { NextResponse } from 'next/server'
import connectDB from '@/lib/db/mongodb'
import FraudAccount from '@/lib/db/models/FraudAccount'
import { loginToProvider, COOKIE_TTL_MS } from '@/lib/fraud/check'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

export async function PUT(req, { params }) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await connectDB()
  const body = await req.json()
  const account = await FraudAccount.findByIdAndUpdate(
    params.id,
    { $set: { active: body.active, label: body.label } },
    { new: true }
  )
  if (!account) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json({ id: account._id.toString(), active: account.active, label: account.label })
}

export async function DELETE(req, { params }) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await connectDB()
  await FraudAccount.findByIdAndDelete(params.id)
  return NextResponse.json({ success: true })
}

// POST /{id}/refresh — force re-login and refresh cookies
export async function POST(req, { params }) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await connectDB()
  const account = await FraudAccount.findById(params.id)
  if (!account) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  try {
    const jar = await loginToProvider(account.provider, account.email, account.password)
    account.cookies = JSON.stringify(jar)
    account.cookiesUpdatedAt = new Date()
    await account.save()
    return NextResponse.json({
      id: account._id.toString(),
      sessionValid: true,
      cookiesUpdatedAt: account.cookiesUpdatedAt,
    })
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 422 })
  }
}
