import { NextResponse } from 'next/server'
import connectDB from '@/lib/db/mongodb'
import LegalPage from '@/lib/db/models/LegalPage'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

export async function GET(req) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await connectDB()
  const pages = await LegalPage.find({}, 'slug title lastUpdated').lean()
  return NextResponse.json(pages)
}
