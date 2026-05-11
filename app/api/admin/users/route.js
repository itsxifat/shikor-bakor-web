import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import User from '@/lib/db/models/User'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

export async function GET(req) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const page  = Math.max(1, parseInt(searchParams.get('page')  || '1'))
  const limit = Math.max(1, parseInt(searchParams.get('limit') || '20'))
  const skip  = (page - 1) * limit

  await connectDB()
  const [users, total] = await Promise.all([
    User.find().sort({ createdAt: -1 }).skip(skip).limit(limit).select('-password -emailVerifyToken -passwordResetToken -passwordResetExpires').lean(),
    User.countDocuments(),
  ])

  return NextResponse.json({
    users: users.map(u => ({ ...u, id: u._id.toString(), _id: undefined, __v: undefined })),
    total,
    page,
    pages: Math.ceil(total / limit),
  })
}
