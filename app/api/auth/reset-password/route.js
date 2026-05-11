import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { connectDB } from '@/lib/db/mongodb'
import User from '@/lib/db/models/User'

export async function POST(req) {
  try {
    const { token, password } = await req.json()

    if (!token || !password) {
      return NextResponse.json({ error: 'Token and password are required.' }, { status: 400 })
    }
    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters.' }, { status: 400 })
    }

    await connectDB()
    const user = await User.findOne({
      passwordResetToken:   token,
      passwordResetExpires: { $gt: new Date() },
    })

    if (!user) {
      return NextResponse.json({ error: 'Invalid or expired reset token.' }, { status: 400 })
    }

    user.password             = await bcrypt.hash(password, 12)
    user.passwordResetToken   = undefined
    user.passwordResetExpires = undefined
    await user.save()

    return NextResponse.json({ message: 'Password updated successfully.' })
  } catch (err) {
    console.error('Reset password error:', err)
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}
