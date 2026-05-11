import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import User from '@/lib/db/models/User'

export const dynamic = 'force-dynamic'

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url)
    const token = searchParams.get('token')

    if (!token) {
      return NextResponse.redirect(new URL('/login?error=InvalidToken', req.url))
    }

    await connectDB()
    const user = await User.findOne({ emailVerifyToken: token })

    if (!user) {
      return NextResponse.redirect(new URL('/login?error=InvalidToken', req.url))
    }

    user.emailVerified = true
    user.emailVerifyToken = undefined
    await user.save()

    return NextResponse.redirect(new URL('/login?verified=1', req.url))
  } catch (err) {
    console.error('Verify email error:', err)
    return NextResponse.redirect(new URL('/login?error=ServerError', req.url))
  }
}
