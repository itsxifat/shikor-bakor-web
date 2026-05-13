import { NextResponse } from 'next/server'
import connectDB from '@/lib/db/mongodb'
import LegalPage from '@/lib/db/models/LegalPage'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

export async function GET(req, { params }) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await connectDB()
  const page = await LegalPage.findOne({ slug: params.slug }).lean()
  if (!page) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(page)
}

export async function PUT(req, { params }) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await connectDB()
  const body = await req.json()
  const page = await LegalPage.findOneAndUpdate(
    { slug: params.slug },
    { $set: { title: body.title, sections: body.sections, lastUpdated: new Date() } },
    { upsert: true, returnDocument: 'after', new: true }
  )
  return NextResponse.json(page)
}
