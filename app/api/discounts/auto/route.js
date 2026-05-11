import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import Discount from '@/lib/db/models/Discount'

function calcDiscount(discount, items, subtotal) {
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

  let amount = 0
  if (discount.discountType === 'percentage') {
    amount = Math.round((applicableAmount * discount.value) / 100)
  } else {
    amount = discount.value
  }

  if (discount.maxDiscount > 0 && amount > discount.maxDiscount) {
    amount = discount.maxDiscount
  }
  return Math.min(amount, applicableAmount)
}

export async function POST(req) {
  try {
    const { items = [], subtotal } = await req.json()

    await connectDB()
    const now = new Date()

    const autoDiscounts = await Discount.find({
      type:   'auto',
      active: true,
      $or: [
        { validFrom:  { $exists: false } },
        { validFrom:  null },
        { validFrom:  { $lte: now } },
      ],
    }).where('$or').equals([
      { validUntil: { $exists: false } },
      { validUntil: null },
      { validUntil: { $gte: now } },
    ])

    let best = null
    let bestAmount = 0

    for (const d of autoDiscounts) {
      if (d.minOrderAmount > 0 && subtotal < d.minOrderAmount) continue
      if (d.maxUses > 0 && d.usedCount >= d.maxUses) continue

      const amount = calcDiscount(d, items, subtotal)
      if (amount > bestAmount) {
        bestAmount = amount
        best = d
      }
    }

    if (!best) return NextResponse.json({ discountAmount: 0, discountName: null })

    return NextResponse.json({
      discountAmount: bestAmount,
      discountName:   best.name,
      discountId:     best._id.toString(),
    })
  } catch (err) {
    console.error('Auto discount error:', err)
    return NextResponse.json({ discountAmount: 0, discountName: null }, { status: 500 })
  }
}
