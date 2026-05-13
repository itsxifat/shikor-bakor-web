import { NextResponse } from 'next/server'
import connectDB from '@/lib/db/mongodb'
import FraudAccount from '@/lib/db/models/FraudAccount'
import { loginToProvider, COOKIE_TTL_MS } from '@/lib/fraud/check'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

export async function GET(req) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await connectDB()
  const accounts = await FraudAccount.find().sort({ provider: 1, createdAt: 1 }).lean()
  return NextResponse.json(accounts.map(a => ({
    id: a._id.toString(),
    provider: a.provider,
    label: a.label,
    email: a.email,
    active: a.active,
    cookiesUpdatedAt: a.cookiesUpdatedAt,
    sessionValid: !!(a.cookiesUpdatedAt &&
      (Date.now() - new Date(a.cookiesUpdatedAt).getTime()) < COOKIE_TTL_MS),
    createdAt: a.createdAt,
  })))
}

export async function POST(req) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { provider, label, email, password } = await req.json()
  if (!provider || !email || !password) {
    return NextResponse.json({ error: 'provider, email, and password are required' }, { status: 400 })
  }
  await connectDB()

  // Test login immediately
  let jar = {}
  try {
    jar = await loginToProvider(provider, email, password)
  } catch (err) {
    return NextResponse.json({ error: `Login failed: ${err.message}` }, { status: 422 })
  }

  const account = await FraudAccount.create({
    provider, label: label || email, email, password,
    cookies: JSON.stringify(jar),
    cookiesUpdatedAt: new Date(),
    active: true,
  })

  return NextResponse.json({
    id: account._id.toString(),
    provider: account.provider,
    label: account.label,
    email: account.email,
    active: account.active,
    cookiesUpdatedAt: account.cookiesUpdatedAt,
    sessionValid: true,
  }, { status: 201 })
}
