import nodemailer from 'nodemailer'
import { connectDB } from '@/lib/db/mongodb'
import Settings from '@/lib/db/models/Settings'

export async function sendEmail({ to, subject, html, text }) {
  await connectDB()
  const settings = await Settings.findOne().lean()
  const cfg = settings?.email

  if (!cfg?.user || !cfg?.password) {
    throw new Error('Email not configured. Add credentials in Admin → Settings.')
  }

  let transportConfig
  if (cfg.provider === 'gmail') {
    transportConfig = {
      service: 'gmail',
      auth: { user: cfg.user, pass: cfg.password },
    }
  } else {
    transportConfig = {
      host: cfg.host,
      port: cfg.port || 587,
      secure: cfg.secure || false,
      auth: { user: cfg.user, pass: cfg.password },
    }
  }

  const transporter = nodemailer.createTransport(transportConfig)

  const fromEmail = cfg.fromEmail || cfg.user
  const fromName = cfg.fromName || 'শিকড় বাকড়'
  const from = `"${fromName}" <${fromEmail}>`

  await transporter.sendMail({
    from,
    to,
    subject,
    text: text || '',
    html,
    headers: {
      'List-Unsubscribe': `<mailto:${fromEmail}?subject=unsubscribe>`,
    },
  })
}
