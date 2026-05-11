import mongoose from 'mongoose'

const bilingualString = {
  bn: { type: String, default: '' },
  en: { type: String, default: '' },
}

const ProductSchema = new mongoose.Schema(
  {
    name:            { bn: { type: String, required: true }, en: { type: String, required: true } },
    slug:            { type: String, required: true, unique: true, lowercase: true, trim: true },
    category:        { type: String, required: true, trim: true },
    price:           { type: Number, required: true, min: 0 },
    currency:        { type: String, default: 'BDT' },
    weight:          { type: String, default: '' },
    description:     bilingualString,
    benefits:        { bn: [String], en: [String] },
    ingredients:     bilingualString,
    how_to_use:      bilingualString,
    images:          { type: [String], default: [] },
    meta_title:      bilingualString,
    meta_description:bilingualString,
    keywords:        { type: [String], default: [] },
    stock_status:    { type: String, enum: ['in_stock', 'out_of_stock'], default: 'in_stock' },
    featured:        { type: Boolean, default: false },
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

// ── Indexes ──────────────────────────────────────────────────────────────────
// slug is already unique (covered by unique:true above)
ProductSchema.index({ category: 1 })
ProductSchema.index({ featured: 1, createdAt: -1 })
ProductSchema.index({ stock_status: 1 })
ProductSchema.index({ category: 1, featured: 1 })  // compound for listing page filter

export default mongoose.models.Product || mongoose.model('Product', ProductSchema)
