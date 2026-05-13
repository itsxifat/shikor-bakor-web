import mongoose from 'mongoose'

const SectionSchema = new mongoose.Schema({
  title:   { bn: { type: String, default: '' }, en: { type: String, default: '' } },
  content: { bn: { type: String, default: '' }, en: { type: String, default: '' } },
}, { _id: true })

const LegalPageSchema = new mongoose.Schema({
  slug:        { type: String, unique: true, required: true },
  title:       { bn: { type: String, default: '' }, en: { type: String, default: '' } },
  sections:    { type: [SectionSchema], default: [] },
  lastUpdated: { type: Date, default: Date.now },
}, { timestamps: true })

export default mongoose.models.LegalPage || mongoose.model('LegalPage', LegalPageSchema)
