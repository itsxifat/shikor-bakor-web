import mongoose from 'mongoose'

const CategorySchema = new mongoose.Schema(
  {
    name:        { bn: { type: String, required: true }, en: { type: String, required: true } },
    slug:        { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { bn: { type: String, default: '' }, en: { type: String, default: '' } },
    image:       { type: String, default: '' },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform(_, ret) {
        ret.id = ret._id.toString()
        delete ret._id
        delete ret.__v
        return ret
      },
    },
  }
)

export default mongoose.models.Category || mongoose.model('Category', CategorySchema)
