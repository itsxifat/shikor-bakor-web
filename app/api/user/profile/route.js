import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { connectDB } from '@/lib/db/mongodb'
import User from '@/lib/db/models/User'

export async function GET(req) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await connectDB()
  const user = await User.findById(session.user.id).select('-password -emailVerifyToken -passwordResetToken -passwordResetExpires')
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

  return NextResponse.json(user.toJSON())
}

export async function PUT(req) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { name, avatar } = await req.json()
  if (!name?.trim()) return NextResponse.json({ error: 'Name is required.' }, { status: 400 })

  await connectDB()
  const user = await User.findByIdAndUpdate(
    session.user.id,
    { $set: { name: name.trim(), ...(avatar !== undefined ? { avatar } : {}) } },
    { new: true }
  ).select('-password -emailVerifyToken -passwordResetToken -passwordResetExpires')

  return NextResponse.json(user.toJSON())
}
