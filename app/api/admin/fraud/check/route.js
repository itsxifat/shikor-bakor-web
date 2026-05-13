import { NextResponse } from 'next/server'
import connectDB from '@/lib/db/mongodb'
import FraudAccount from '@/lib/db/models/FraudAccount'
import { checkFraudForPhone } from '@/lib/fraud/check'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

export async function GET(req) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const phone = searchParams.get('phone')?.replace(/\D/g, '')
  if (!phone) return NextResponse.json({ error: 'phone is required' }, { status: 400 })

  await connectDB()
  const allAccounts = await FraudAccount.find({ active: true }).lean()

  if (allAccounts.length === 0) {
    return NextResponse.json({ error: 'No fraud check accounts configured', results: [] }, { status: 200 })
  }

  // Group by provider, use only the first active account per provider to save rate limits
  const byProvider = {}
  for (const a of allAccounts) {
    if (!byProvider[a.provider]) byProvider[a.provider] = []
    byProvider[a.provider].push(a)
  }

  const allResults = []
  for (const [, accounts] of Object.entries(byProvider)) {
    const results = await checkFraudForPhone(phone, accounts, FraudAccount)
    allResults.push(...results)
  }

  // Aggregate totals across all providers
  const aggregate = allResults.reduce((acc, r) => {
    if (!r.error) {
      acc.total_delivered += r.total_delivered || 0
      acc.total_cancelled += r.total_cancelled || 0
      acc.frauds = [...(acc.frauds || []), ...(r.frauds || [])]
    }
    return acc
  }, { total_delivered: 0, total_cancelled: 0, frauds: [] })

  return NextResponse.json({ phone, results: allResults, aggregate })
}
