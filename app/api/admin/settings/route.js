import { NextResponse } from 'next/server'
import connectDB from '@/lib/db/mongodb'
import Settings from '@/lib/db/models/Settings'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

export async function GET(req) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await connectDB()
  let settings = await Settings.findOne().lean()
  if (!settings) {
    settings = await Settings.create({})
    settings = settings.toJSON()
  }
  return NextResponse.json(settings)
}

export async function PUT(req) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await connectDB()
  const body = await req.json()
  const settings = await Settings.findOneAndUpdate({}, { $set: body }, {
    upsert: true, returnDocument: 'after', new: true,
  })
  return NextResponse.json(settings)
}
