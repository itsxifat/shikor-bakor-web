import mongoose from 'mongoose'

const DeliveryUpdateSchema = new mongoose.Schema({
  status:    { type: String },
  message:   { type: String },
  timestamp: { type: Date, default: Date.now },
}, { _id: false })

const OrderItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId },
  slug:      { type: String },
  name:      { bn: { type: String }, en: { type: String } },
  image:     { type: String },
  price:     { type: Number },
  quantity:  { type: Number },
  subtotal:  { type: Number },
}, { _id: false })

const OrderSchema = new mongoose.Schema({
  orderNumber:              { type: String, unique: true },
  user:                     { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  customer: {
    name:  { type: String },
    email: { type: String },
    phone: { type: String },
  },
  shippingAddress: {
    name:     { type: String },
    phone:    { type: String },
    address:  { type: String },
    city:     { type: String },
    district: { type: String },
  },
  items:                    [OrderItemSchema],
  subtotal:                 { type: Number },
  discountAmount:           { type: Number, default: 0 },
  couponCode:               { type: String },
  shippingCost:             { type: Number, default: 60 },
  total:                    { type: Number },
  paymentMethod:            { type: String, enum: ['cod'], default: 'cod' },
  paymentStatus:            { type: String, enum: ['pending', 'paid'], default: 'pending' },
  status:                   { type: String, enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
  steadfastConsignmentId:   { type: String },
  steadfastTrackingCode:    { type: String },
  deliveryUpdates:          [DeliveryUpdateSchema],
  notes:                    { type: String },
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

OrderSchema.pre('save', function () {
  if (!this.orderNumber) {
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '')
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase()
    this.orderNumber = `SB-${dateStr}-${rand}`
  }
})

export default mongoose.models.Order || mongoose.model('Order', OrderSchema)
