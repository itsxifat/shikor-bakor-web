import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import crypto from 'crypto'
import { connectDB } from '@/lib/db/mongodb'
import User from '@/lib/db/models/User'
import { sendEmail } from '@/lib/email/sender'
import { verifyEmailTemplate } from '@/lib/email/templates'

export async function POST(req) {
  try {
    const { name, email, password } = await req.json()

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'Name, email and password are required.' }, { status: 400 })
    }
    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters.' }, { status: 400 })
    }

    await connectDB()
    const existing = await User.findOne({ email: email.toLowerCase() })
    if (existing) {
      return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 })
    }

    const hashed = await bcrypt.hash(password, 12)
    const emailVerifyToken = crypto.randomBytes(32).toString('hex')

    await User.create({
      name,
      email: email.toLowerCase(),
      password: hashed,
      emailVerifyToken,
      emailVerified: false,
    })

    // Send verification email (fire and forget — don't fail if email not configured)
    try {
      const verifyUrl = `${process.env.NEXTAUTH_URL}/api/auth/verify-email?token=${emailVerifyToken}`
      const { html, text } = verifyEmailTemplate(name, verifyUrl)
      await sendEmail({
        to: email,
        subject: 'শিকড় বাকড়: আপনার ইমেইল যাচাই করুন',
        html,
        text,
      })
    } catch (emailErr) {
      console.error('Verification email failed:', emailErr.message)
    }

    return NextResponse.json({ message: 'Account created. Please verify your email.' }, { status: 201 })
  } catch (err) {
    console.error('Signup error:', err)
    return NextResponse.json({ error: 'Server error. Please try again.' }, { status: 500 })
  }
}
