import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import User from '@/lib/db/models/User'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

export async function PUT(req, { params }) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { role, status } = await req.json()

  const updates = {}
  if (role   && ['customer', 'admin'].includes(role))         updates.role   = role
  if (status && ['active', 'banned'].includes(status))       updates.status = status

  if (!Object.keys(updates).length) {
    return NextResponse.json({ error: 'Nothing to update.' }, { status: 400 })
  }

  await connectDB()
  const user = await User.findByIdAndUpdate(params.id, { $set: updates }, { new: true }).select('-password -emailVerifyToken -passwordResetToken -passwordResetExpires')
  if (!user) return NextResponse.json({ error: 'User not found.' }, { status: 404 })

  return NextResponse.json(user.toJSON())
}
