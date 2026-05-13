import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import User from '@/lib/db/models/User'
import Order from '@/lib/db/models/Order'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

export async function GET(req) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const page   = Math.max(1, parseInt(searchParams.get('page')  || '1'))
  const limit  = Math.max(1, parseInt(searchParams.get('limit') || '20'))
  const search = searchParams.get('search') || ''
  const skip   = (page - 1) * limit

  await connectDB()

  const query = search
    ? { $or: [
        { name:  { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ] }
    : {}

  const [users, total] = await Promise.all([
    User.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select('-password -emailVerifyToken -passwordResetToken -passwordResetExpires')
      .lean(),
    User.countDocuments(query),
  ])

  // Batch order counts for this page of users
  const userIds = users.map(u => u._id)
  const orderCounts = await Order.aggregate([
    { $match: { user: { $in: userIds } } },
    { $group: { _id: '$user', count: { $sum: 1 } } },
  ])
  const countMap = Object.fromEntries(orderCounts.map(r => [r._id.toString(), r.count]))

  return NextResponse.json({
    users: users.map(u => ({
      id:        u._id.toString(),
      name:      u.name,
      email:     u.email,
      avatar:    u.avatar || '',
      role:      u.role,
      status:    u.status,
      googleId:  u.googleId || null,
      phone:     u.savedAddresses?.find(a => a.isDefault)?.phone ||
                 u.savedAddresses?.[0]?.phone || '',
      orderCount: countMap[u._id.toString()] || 0,
      createdAt: u.createdAt,
    })),
    total,
    page,
    pages: Math.ceil(total / limit),
  })
}
