import mongoose from 'mongoose'

const SettingsSchema = new mongoose.Schema({
  uploadMode: { type: String, enum: ['local', 'cloudinary'], default: 'local' },
  cloudinary: {
    cloudName: { type: String, default: '' },
    apiKey:    { type: String, default: '' },
    apiSecret: { type: String, default: '' },
    folder:    { type: String, default: 'shikor-bakor' },
  },
  email: {
    provider:  { type: String, enum: ['gmail', 'smtp'], default: 'gmail' },
    host:      { type: String, default: '' },
    port:      { type: Number, default: 587 },
    secure:    { type: Boolean, default: false },
    user:      { type: String, default: '' },
    password:  { type: String, default: '' },
    fromName:  { type: String, default: 'শিকড় বাকড়' },
    fromEmail: { type: String, default: '' },
  },
  steadfast: {
    apiKey:        { type: String, default: '' },
    secretKey:     { type: String, default: '' },
    webhookSecret: { type: String, default: '' },
  },
}, { timestamps: true })

export default mongoose.models.Settings || mongoose.model('Settings', SettingsSchema)
