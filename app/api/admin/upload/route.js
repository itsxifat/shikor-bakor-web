import { NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'
import connectDB from '@/lib/db/mongodb'
import Settings from '@/lib/db/models/Settings'

function auth(req) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  return token === process.env.ADMIN_TOKEN
}

export async function POST(req) {
  if (!auth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await connectDB()
  const settings = await Settings.findOne().lean()
  const mode = settings?.uploadMode || 'local'

  let formData
  try {
    formData = await req.formData()
  } catch {
    return NextResponse.json({ error: 'Invalid form data' }, { status: 400 })
  }

  const file = formData.get('file')
  if (!file || typeof file === 'string') {
    return NextResponse.json({ error: 'No file provided' }, { status: 400 })
  }

  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  if (mode === 'cloudinary') {
    const { cloudName, apiKey, apiSecret, folder } = settings?.cloudinary || {}
    if (!cloudName || !apiKey || !apiSecret) {
      return NextResponse.json({ error: 'Cloudinary credentials not configured. Go to Settings to add them.' }, { status: 400 })
    }

    try {
      const { v2: cloudinary } = await import('cloudinary')
      cloudinary.config({ cloud_name: cloudName, api_key: apiKey, api_secret: apiSecret })

      const result = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { folder: folder || 'shikor-bakor', resource_type: 'image' },
          (error, result) => (error ? reject(error) : resolve(result))
        ).end(buffer)
      })

      return NextResponse.json({ url: result.secure_url })
    } catch (err) {
      return NextResponse.json({ error: `Cloudinary upload failed: ${err.message}` }, { status: 500 })
    }
  }

  // Local storage
  const ext = (file.name || 'image').split('.').pop().toLowerCase() || 'jpg'
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
  const uploadDir = path.join(process.cwd(), 'public', 'uploads')

  try {
    await mkdir(uploadDir, { recursive: true })
    await writeFile(path.join(uploadDir, filename), buffer)
    return NextResponse.json({ url: `/uploads/${filename}` })
  } catch (err) {
    return NextResponse.json({ error: `Failed to save file: ${err.message}` }, { status: 500 })
  }
}
