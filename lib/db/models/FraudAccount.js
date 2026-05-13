import mongoose from 'mongoose'

const FraudAccountSchema = new mongoose.Schema({
  provider:          { type: String, enum: ['steadfast', 'packzy'], required: true },
  label:             { type: String, default: '' },
  email:             { type: String, required: true },
  password:          { type: String, required: true },
  cookies:           { type: String, default: '' },      // JSON stringified cookie jar
  cookiesUpdatedAt:  { type: Date },
  active:            { type: Boolean, default: true },
}, {
  timestamps: true,
  toJSON: {
    transform(doc, ret) {
      ret.id = ret._id.toString()
      delete ret._id
      delete ret.__v
      delete ret.password
      delete ret.cookies
      return ret
    },
  },
})

export default mongoose.models.FraudAccount || mongoose.model('FraudAccount', FraudAccountSchema)
