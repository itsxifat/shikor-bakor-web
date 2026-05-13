import { NextResponse } from 'next/server'
import connectDB from '@/lib/db/mongodb'
import LegalPage from '@/lib/db/models/LegalPage'

export async function GET(req, { params }) {
  await connectDB()
  const page = await LegalPage.findOne({ slug: params.slug }).lean()
  if (!page) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(page)
}
