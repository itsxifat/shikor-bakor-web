import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { connectDB } from '@/lib/db/mongodb'
import Order from '@/lib/db/models/Order'
import Product from '@/lib/db/models/Product'
import Discount from '@/lib/db/models/Discount'
import { sendEmail } from '@/lib/email/sender'
import { orderConfirmationTemplate } from '@/lib/email/templates'

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions)
    const body = await req.json()
    const { customer, shippingAddress, items, subtotal, discountAmount, couponCode, total, notes } = body

    if (!items?.length || !customer?.name || !customer?.phone || !shippingAddress?.address) {
      return NextResponse.json({ error: 'Missing required order fields.' }, { status: 400 })
    }

    await connectDB()

    // Stock check — verify every item is still in_stock at order time
    const slugs = items.map(i => i.slug)
    const products = await Product.find({ slug: { $in: slugs } }).select('slug stock_status name').lean()
    const outOfStock = products.filter(p => p.stock_status !== 'in_stock')
    if (outOfStock.length > 0) {
      const names = outOfStock.map(p => p.name?.bn || p.name?.en || p.slug).join(', ')
      return NextResponse.json({ error: `স্টকে নেই: ${names}` }, { status: 409 })
    }

    const orderData = {
      customer,
      shippingAddress,
      items,
      subtotal: subtotal || 0,
      discountAmount: discountAmount || 0,
      couponCode,
      shippingCost: 60,
      total: total || 0,
      paymentMethod: 'cod',
      notes,
    }

    if (session?.user?.id) {
      orderData.user = session.user.id
    }

    const order = await Order.create(orderData)

    // Mark coupon as used
    if (couponCode && session?.user?.id) {
      await Discount.findOneAndUpdate(
        { code: couponCode.toUpperCase().trim(), type: 'coupon' },
        { $inc: { usedCount: 1 }, $addToSet: { usedBy: session.user.id } }
      )
    } else if (couponCode) {
      await Discount.findOneAndUpdate(
        { code: couponCode.toUpperCase().trim(), type: 'coupon' },
        { $inc: { usedCount: 1 } }
      )
    }

    // Send confirmation email
    try {
      if (customer.email) {
        const { html, text } = orderConfirmationTemplate(order.toJSON(), 'bn')
        await sendEmail({
          to: customer.email,
          subject: `অর্ডার নিশ্চিত: ${order.orderNumber}`,
          html,
          text,
        })
      }
    } catch (emailErr) {
      console.error('Order confirmation email failed:', emailErr.message)
    }

    return NextResponse.json(order.toJSON(), { status: 201 })
  } catch (err) {
    console.error('Create order error:', err)
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}

export async function GET(req) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await connectDB()
  const orders = await Order.find({ user: session.user.id }).sort({ createdAt: -1 }).lean()
  return NextResponse.json(orders.map(o => ({ ...o, id: o._id.toString(), _id: undefined, __v: undefined })))
}
