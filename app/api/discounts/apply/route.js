import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { connectDB } from '@/lib/db/mongodb'
import Discount from '@/lib/db/models/Discount'

export async function POST(req) {
  try {
    const { code, items = [], subtotal } = await req.json()
    if (!code) return NextResponse.json({ valid: false, error: 'Coupon code is required.' }, { status: 400 })

    const session = await getServerSession(authOptions)
    const userId = session?.user?.id

    await connectDB()
    const discount = await Discount.findOne({
      code:   code.toUpperCase().trim(),
      type:   'coupon',
      active: true,
    })

    if (!discount) {
      return NextResponse.json({ valid: false, error: 'Invalid coupon code.' })
    }

    const now = new Date()
    if (discount.validFrom && now < discount.validFrom) {
      return NextResponse.json({ valid: false, error: 'Coupon is not yet active.' })
    }
    if (discount.validUntil && now > discount.validUntil) {
      return NextResponse.json({ valid: false, error: 'Coupon has expired.' })
    }
    if (discount.minOrderAmount > 0 && subtotal < discount.minOrderAmount) {
      return NextResponse.json({ valid: false, error: `Minimum order amount is ৳${discount.minOrderAmount}.` })
    }
    if (discount.maxUses > 0 && discount.usedCount >= discount.maxUses) {
      return NextResponse.json({ valid: false, error: 'Coupon usage limit reached.' })
    }
    if (userId && discount.usedBy.map(id => id.toString()).includes(userId)) {
      return NextResponse.json({ valid: false, error: 'You have already used this coupon.' })
    }

    // Calculate applicable subtotal based on scope
    let applicableAmount = subtotal
    if (discount.scope === 'category') {
      applicableAmount = items
        .filter(i => i.categorySlug === discount.categorySlug)
        .reduce((sum, i) => sum + i.price * i.quantity, 0)
    } else if (discount.scope === 'product') {
      applicableAmount = items
        .filter(i => i.productSlug === discount.productSlug)
        .reduce((sum, i) => sum + i.price * i.quantity, 0)
    }

    let discountAmount = 0
    if (discount.discountType === 'percentage') {
      discountAmount = Math.round((applicableAmount * discount.value) / 100)
    } else {
      discountAmount = discount.value
    }

    // Cap
    if (discount.maxDiscount > 0 && discountAmount > discount.maxDiscount) {
      discountAmount = discount.maxDiscount
    }

    discountAmount = Math.min(discountAmount, applicableAmount)

    return NextResponse.json({
      valid:        true,
      discountAmount,
      discountType: discount.discountType,
      value:        discount.value,
      name:         discount.name,
    })
  } catch (err) {
    console.error('Apply discount error:', err)
    return NextResponse.json({ valid: false, error: 'Server error.' }, { status: 500 })
  }
}
