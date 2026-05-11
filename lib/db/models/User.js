import mongoose from 'mongoose'

const AddressSchema = new mongoose.Schema({
  label:     { type: String },
  name:      { type: String },
  phone:     { type: String },
  address:   { type: String },
  city:      { type: String },
  district:  { type: String },
  isDefault: { type: Boolean, default: false },
}, { _id: true })

const UserSchema = new mongoose.Schema({
  name:                 { type: String, required: true },
  email:                { type: String, required: true, unique: true, lowercase: true, trim: true },
  password:             { type: String },
  avatar:               { type: String, default: '' },
  role:                 { type: String, enum: ['customer', 'admin'], default: 'customer' },
  status:               { type: String, enum: ['active', 'banned'], default: 'active' },
  emailVerified:        { type: Boolean, default: false },
  emailVerifyToken:     { type: String },
  passwordResetToken:   { type: String },
  passwordResetExpires: { type: Date },
  googleId:             { type: String },
  savedAddresses:       [AddressSchema],
}, {
  timestamps: true,
  toJSON: {
    transform(doc, ret) {
      ret.id = ret._id.toString()
      delete ret._id
      delete ret.__v
      delete ret.password
      return ret
    },
  },
})

export default mongoose.models.User || mongoose.model('User', UserSchema)
