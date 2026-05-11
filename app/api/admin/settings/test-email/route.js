import { NextResponse } from 'next/server'
import { sendEmail } from '@/lib/email/sender'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

export async function POST(req) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { to } = await req.json()
  if (!to) return NextResponse.json({ error: 'Recipient email is required.' }, { status: 400 })

  try {
    await sendEmail({
      to,
      subject: 'শিকড় বাকড়: Test Email',
      html: `<div style="font-family:Arial,sans-serif;padding:24px;background:#FAF7F0;">
        <div style="max-width:480px;margin:0 auto;background:#fff;border-radius:12px;padding:32px;">
          <div style="background:#2D5016;padding:16px 24px;border-radius:8px;margin-bottom:24px;">
            <h1 style="color:#FAF7F0;margin:0;font-size:20px;">শিকড় বাকড়</h1>
          </div>
          <h2 style="color:#2D5016;margin:0 0 16px;">Test Email Successful</h2>
          <p style="color:#2C2316;margin:0;">Your email settings are configured correctly. This is a test email sent from Shikor Bakor admin panel.</p>
        </div>
      </div>`,
      text: 'This is a test email from Shikor Bakor. Your email settings are configured correctly.',
    })
    return NextResponse.json({ success: true, message: `Test email sent to ${to}` })
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Failed to send test email.' }, { status: 500 })
  }
}
