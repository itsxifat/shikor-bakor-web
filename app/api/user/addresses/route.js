import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { connectDB } from '@/lib/db/mongodb'
import User from '@/lib/db/models/User'

export async function GET(req) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await connectDB()
  const user = await User.findById(session.user.id).select('savedAddresses')
  return NextResponse.json(user?.savedAddresses || [])
}

export async function POST(req) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  await connectDB()
  const user = await User.findById(session.user.id)

  // If this is set as default, unset others
  if (body.isDefault) {
    user.savedAddresses.forEach(a => { a.isDefault = false })
  }

  user.savedAddresses.push(body)
  await user.save()

  return NextResponse.json(user.savedAddresses, { status: 201 })
}

export async function PUT(req) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  const body = await req.json()

  await connectDB()
  const user = await User.findById(session.user.id)
  const addr = user.savedAddresses.id(id)
  if (!addr) return NextResponse.json({ error: 'Address not found.' }, { status: 404 })

  if (body.isDefault) {
    user.savedAddresses.forEach(a => { a.isDefault = false })
  }

  Object.assign(addr, body)
  await user.save()

  return NextResponse.json(user.savedAddresses)
}

export async function DELETE(req) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')

  await connectDB()
  const user = await User.findById(session.user.id)
  user.savedAddresses = user.savedAddresses.filter(a => a._id.toString() !== id)
  await user.save()

  return NextResponse.json(user.savedAddresses)
}
