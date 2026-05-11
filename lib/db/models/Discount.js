import mongoose from 'mongoose'

const DiscountSchema = new mongoose.Schema({
  name:           { type: String, required: true },
  type:           { type: String, enum: ['coupon', 'auto'], required: true },
  code:           { type: String, sparse: true, unique: true },
  discountType:   { type: String, enum: ['percentage', 'fixed'], required: true },
  value:          { type: Number, required: true },
  scope:          { type: String, enum: ['all', 'category', 'product'], default: 'all' },
  categorySlug:   { type: String },
  productSlug:    { type: String },
  minOrderAmount: { type: Number, default: 0 },
  maxDiscount:    { type: Number, default: 0 },
  maxUses:        { type: Number, default: 0 },
  usedCount:      { type: Number, default: 0 },
  usedBy:         [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  validFrom:      { type: Date },
  validUntil:     { type: Date },
  active:         { type: Boolean, default: true },
}, {
  timestamps: true,
  toJSON: {
    transform(doc, ret) {
      ret.id = ret._id.toString()
      delete ret._id
      delete ret.__v
      return ret
    },
  },
})

export default mongoose.models.Discount || mongoose.model('Discount', DiscountSchema)
