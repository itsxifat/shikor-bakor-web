import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { connectDB } from '@/lib/db/mongodb'
import User from '@/lib/db/models/User'
import { sendEmail } from '@/lib/email/sender'
import { resetPasswordTemplate } from '@/lib/email/templates'

export async function POST(req) {
  try {
    const { email } = await req.json()
    if (!email) {
      return NextResponse.json({ error: 'Email is required.' }, { status: 400 })
    }

    await connectDB()
    const user = await User.findOne({ email: email.toLowerCase() })

    // Always return success to avoid email enumeration
    if (!user) {
      return NextResponse.json({ message: 'If an account exists, a reset link has been sent.' })
    }

    const passwordResetToken = crypto.randomBytes(32).toString('hex')
    user.passwordResetToken   = passwordResetToken
    user.passwordResetExpires = new Date(Date.now() + 60 * 60 * 1000) // 1 hour
    await user.save()

    try {
      const resetUrl = `${process.env.NEXTAUTH_URL}/reset-password?token=${passwordResetToken}`
      const { html, text } = resetPasswordTemplate(user.name, resetUrl)
      await sendEmail({
        to: user.email,
        subject: 'শিকড় বাকড়: পাসওয়ার্ড রিসেট',
        html,
        text,
      })
    } catch (emailErr) {
      console.error('Reset email failed:', emailErr.message)
    }

    return NextResponse.json({ message: 'If an account exists, a reset link has been sent.' })
  } catch (err) {
    console.error('Forgot password error:', err)
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}
