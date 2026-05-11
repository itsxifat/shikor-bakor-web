'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useCart } from '@/lib/context/CartContext'
import { useLanguage } from '@/lib/context/LanguageContext'
import Link from 'next/link'

const SHIPPING = 60

const inputCls = 'w-full box-border px-3.5 py-3 rounded-xl text-sm outline-none transition-all duration-200 font-[inherit]'
const inputStyle = { border: '1.5px solid rgba(44,35,22,0.18)', backgroundColor: '#fff', color: '#2C2316' }
const inputFocus = e => { e.target.style.borderColor = '#2D5016'; e.target.style.boxShadow = '0 0 0 3px rgba(45,80,22,0.08)' }
const inputBlur  = e => { e.target.style.borderColor = 'rgba(44,35,22,0.18)'; e.target.style.boxShadow = 'none' }

function Card({ title, children }) {
  return (
    <div className="rounded-2xl p-5 sm:p-6 mb-4" style={{ backgroundColor: '#fff', boxShadow: '0 2px 14px rgba(44,35,22,0.07)', border: '1px solid rgba(44,35,22,0.06)' }}>
      {title && <h2 className="m-0 mb-5 text-base font-bold" style={{ color: '#2D5016' }}>{title}</h2>}
      {children}
    </div>
  )
}

function FieldLabel({ children, optional }) {
  return (
    <label className="flex items-center gap-1.5 text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: '#6b5c48' }}>
      {children}
      {optional && <span className="normal-case tracking-normal font-normal" style={{ color: '#9e8f7a' }}>(ঐচ্ছিক)</span>}
    </label>
  )
}

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart()
  const { data: session } = useSession()
  const { lang } = useLanguage()
  const router = useRouter()

  const [savedAddresses, setSavedAddresses] = useState([])
  const [selectedAddressId, setSelectedAddressId] = useState('')
  const [customer, setCustomer] = useState({ name: '', email: '' })
  const [address, setAddress] = useState({ phone: '', address: '', city: '', district: '' })
  const [saveAddress, setSaveAddress] = useState(false)
  const [notes, setNotes] = useState('')
  const [couponCode, setCouponCode] = useState('')
  const [couponResult, setCouponResult] = useState(null)
  const [autoDiscount, setAutoDiscount] = useState(null)
  const [applyingCoupon, setApplyingCoupon] = useState(false)
  const [placing, setPlacing] = useState(false)
  const [error, setError] = useState('')

  // Pre-fill name + email from session immediately
  useEffect(() => {
    if (session?.user) {
      setCustomer(p => ({
        name:  p.name  || session.user.name  || '',
        email: p.email || session.user.email || '',
      }))
      // Load saved addresses
      fetch('/api/user/addresses')
        .then(r => r.json())
        .then(data => {
          if (!Array.isArray(data) || data.length === 0) return
          setSavedAddresses(data)
          // Auto-select default address, or first one
          const def = data.find(a => a.isDefault) || data[0]
          setSelectedAddressId(def._id)
          setAddress({ phone: def.phone || '', address: def.address || '', city: def.city || '', district: def.district || '' })
        })
    }
  }, [session])

  // Auto-discount
  useEffect(() => {
    if (cartItems.length === 0) return
    const items = cartItems.map(i => ({ productSlug: i.product.slug, price: i.product.price, quantity: i.quantity }))
    fetch('/api/discounts/auto', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items, subtotal: cartTotal }),
    }).then(r => r.json()).then(d => { if (d.discountAmount > 0) setAutoDiscount(d) })
  }, [cartItems, cartTotal])

  const couponDiscountAmount = couponResult?.valid ? couponResult.discountAmount : 0
  const autoDiscountAmount   = autoDiscount?.discountAmount || 0
  const appliedDiscount = couponResult?.valid
    ? (couponDiscountAmount >= autoDiscountAmount ? couponResult : { discountAmount: autoDiscountAmount, discountName: autoDiscount?.discountName, fromAuto: true })
    : (autoDiscount ? { discountAmount: autoDiscountAmount, discountName: autoDiscount.discountName, fromAuto: true } : null)
  const discountAmount = appliedDiscount?.discountAmount || 0
  const total = Math.max(0, cartTotal - discountAmount) + SHIPPING

  const handleSavedAddressSelect = (e) => {
    const id = e.target.value
    setSelectedAddressId(id)
    if (!id) {
      setAddress({ phone: '', address: '', city: '', district: '' })
      return
    }
    const addr = savedAddresses.find(a => a._id === id)
    if (addr) setAddress({ phone: addr.phone || '', address: addr.address || '', city: addr.city || '', district: addr.district || '' })
  }

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return
    setApplyingCoupon(true)
    const items = cartItems.map(i => ({ productSlug: i.product.slug, categorySlug: i.product.categorySlug || '', price: i.product.price, quantity: i.quantity }))
    const res = await fetch('/api/discounts/apply', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: couponCode, items, subtotal: cartTotal }),
    })
    setCouponResult(await res.json())
    setApplyingCoupon(false)
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault()
    if (cartItems.length === 0) { setError('কার্ট খালি।'); return }
    setError('')
    setPlacing(true)

    // Save new address first if requested
    if (saveAddress && !selectedAddressId && session?.user) {
      await fetch('/api/user/addresses', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: customer.name, phone: address.phone, address: address.address, city: address.city, district: address.district }),
      }).catch(() => {})
    }

    const items = cartItems.map(i => ({
      productId: i.product.id,
      slug:      i.product.slug,
      name:      i.product.name,
      image:     i.product.image,
      price:     i.product.price,
      quantity:  i.quantity,
      subtotal:  i.product.price * i.quantity,
    }))

    try {
      const res = await fetch('/api/orders', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: { ...customer, phone: address.phone },
          shippingAddress: { ...address, name: customer.name },
          items, subtotal: cartTotal, discountAmount,
          couponCode: (!appliedDiscount?.fromAuto && couponResult?.valid) ? couponCode : undefined,
          shippingCost: SHIPPING, total, notes,
        }),
      })
      const order = await res.json()
      if (res.ok) {
        clearCart()
        router.push(session?.user ? `/account/orders` : `/track?order=${order.orderNumber}`)
      } else {
        setError(order.error || 'অর্ডার দেওয়া যায়নি।')
      }
    } catch { setError('সংযোগ সমস্যা।') }
    setPlacing(false)
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4" style={{ backgroundColor: '#FAF7F0', paddingTop: '120px' }}>
        <p className="text-lg font-semibold" style={{ color: '#2D5016' }}>কার্ট খালি</p>
        <Link href="/products" className="px-6 py-2.5 rounded-xl font-semibold text-sm" style={{ backgroundColor: '#2D5016', color: '#FAF7F0', textDecoration: 'none' }}>
          পণ্য দেখুন
        </Link>
      </div>
    )
  }

  const isNewAddress = !selectedAddressId

  return (
    <div className="min-h-screen px-4 sm:px-5 pb-20" style={{ backgroundColor: '#FAF7F0', paddingTop: '100px' }}>
      <div className="max-w-[1100px] mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8" style={{ color: '#2D5016' }}>চেকআউট</h1>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-5 lg:gap-8 items-start">

          {/* ── Left: form ── */}
          <div className="flex flex-col gap-4">

            {/* Contact info */}
            <Card title="যোগাযোগের তথ্য">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <FieldLabel>নাম</FieldLabel>
                  <input className={inputCls} style={inputStyle} type="text" value={customer.name} onChange={e => setCustomer(p => ({ ...p, name: e.target.value }))} required onFocus={inputFocus} onBlur={inputBlur} placeholder="আপনার পূর্ণ নাম" />
                </div>
                <div className="sm:col-span-2">
                  <FieldLabel optional>ইমেইল</FieldLabel>
                  <input className={inputCls} style={inputStyle} type="email" value={customer.email} onChange={e => setCustomer(p => ({ ...p, email: e.target.value }))} onFocus={inputFocus} onBlur={inputBlur} placeholder="অর্ডার নিশ্চিতকরণ পাঠানো হবে" />
                </div>
              </div>
            </Card>

            {/* Delivery address */}
            <Card title="ডেলিভারি ঠিকানা">

              {/* Saved address cards */}
              {savedAddresses.length > 0 && (
                <div className="mb-5">
                  <FieldLabel>সংরক্ষিত ঠিকানা</FieldLabel>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                    {savedAddresses.map(a => {
                      const active = selectedAddressId === a._id
                      return (
                        <button
                          key={a._id}
                          type="button"
                          onClick={() => handleSavedAddressSelect({ target: { value: a._id } })}
                          className="text-left p-3.5 rounded-xl transition-all duration-150 w-full"
                          style={{
                            border: `2px solid ${active ? '#2D5016' : 'rgba(44,35,22,0.12)'}`,
                            backgroundColor: active ? 'rgba(45,80,22,0.06)' : '#fff',
                            cursor: 'pointer',
                          }}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="m-0 text-sm font-semibold truncate" style={{ color: active ? '#2D5016' : '#2C2316' }}>
                                {a.label || a.name || a.address}
                              </p>
                              <p className="m-0 text-xs mt-0.5 truncate" style={{ color: '#9e8f7a' }}>
                                {a.address && `${a.address}, `}{a.city}{a.district && `, ${a.district}`}
                              </p>
                              {a.phone && (
                                <p className="m-0 text-xs mt-0.5" style={{ color: '#9e8f7a' }}>{a.phone}</p>
                              )}
                            </div>
                            <div
                              className="w-4 h-4 rounded-full flex-shrink-0 mt-0.5 flex items-center justify-center"
                              style={{ border: `2px solid ${active ? '#2D5016' : 'rgba(44,35,22,0.2)'}`, backgroundColor: active ? '#2D5016' : 'transparent' }}
                            >
                              {active && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </div>
                          </div>
                        </button>
                      )
                    })}

                    {/* New address option */}
                    <button
                      type="button"
                      onClick={() => handleSavedAddressSelect({ target: { value: '' } })}
                      className="text-left p-3.5 rounded-xl transition-all duration-150 w-full flex items-center gap-2.5"
                      style={{
                        border: `2px dashed ${!selectedAddressId ? '#2D5016' : 'rgba(44,35,22,0.15)'}`,
                        backgroundColor: !selectedAddressId ? 'rgba(45,80,22,0.04)' : '#fff',
                        cursor: 'pointer',
                      }}
                    >
                      <span
                        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-base leading-none"
                        style={{ backgroundColor: !selectedAddressId ? '#2D5016' : 'rgba(44,35,22,0.08)', color: !selectedAddressId ? '#FAF7F0' : '#6b5c48' }}
                      >+</span>
                      <span className="text-sm font-medium" style={{ color: !selectedAddressId ? '#2D5016' : '#6b5c48' }}>নতুন ঠিকানা লিখুন</span>
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <FieldLabel>ফোন নম্বর</FieldLabel>
                  <input className={inputCls} style={inputStyle} type="tel" value={address.phone} onChange={e => setAddress(p => ({ ...p, phone: e.target.value }))} required onFocus={inputFocus} onBlur={inputBlur} placeholder="01XXXXXXXXX" />
                </div>
                <div className="sm:col-span-2">
                  <FieldLabel>সম্পূর্ণ ঠিকানা</FieldLabel>
                  <input className={inputCls} style={inputStyle} type="text" value={address.address} onChange={e => setAddress(p => ({ ...p, address: e.target.value }))} required onFocus={inputFocus} onBlur={inputBlur} placeholder="বাড়ি নম্বর, রাস্তা, এলাকা..." />
                </div>
                <div>
                  <FieldLabel>শহর / উপজেলা</FieldLabel>
                  <input className={inputCls} style={inputStyle} type="text" value={address.city} onChange={e => setAddress(p => ({ ...p, city: e.target.value }))} required onFocus={inputFocus} onBlur={inputBlur} />
                </div>
                <div>
                  <FieldLabel>জেলা</FieldLabel>
                  <input className={inputCls} style={inputStyle} type="text" value={address.district} onChange={e => setAddress(p => ({ ...p, district: e.target.value }))} required onFocus={inputFocus} onBlur={inputBlur} />
                </div>
              </div>

              {/* Save new address option */}
              {isNewAddress && session?.user && (
                <label className="flex items-center gap-3 mt-4 cursor-pointer select-none">
                  <div
                    onClick={() => setSaveAddress(v => !v)}
                    className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 transition-colors duration-150"
                    style={{ backgroundColor: saveAddress ? '#2D5016' : '#fff', border: `2px solid ${saveAddress ? '#2D5016' : 'rgba(44,35,22,0.25)'}` }}
                  >
                    {saveAddress && (
                      <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="#FAF7F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>
                  <span className="text-sm font-medium" style={{ color: '#2C2316' }}>এই ঠিকানা সংরক্ষণ করুন</span>
                </label>
              )}
            </Card>

            {/* Notes */}
            <Card>
              <FieldLabel optional>অর্ডার নোট</FieldLabel>
              <textarea
                value={notes} onChange={e => setNotes(e.target.value)} rows={3}
                placeholder="ডেলিভারি সম্পর্কে বিশেষ নির্দেশনা..."
                className={`${inputCls} resize-y`} style={{ ...inputStyle, fontFamily: 'inherit' }}
                onFocus={inputFocus} onBlur={inputBlur}
              />
            </Card>
          </div>

          {/* ── Right: order summary ── */}
          <div className="lg:sticky lg:top-[100px] flex flex-col gap-4">
            <Card title="অর্ডার সারসংক্ষেপ">

              <ul className="m-0 p-0 list-none flex flex-col gap-3 mb-5">
                {cartItems.map(item => {
                  const name = lang === 'bn'
                    ? (item.product.name?.bn || item.product.name?.en || item.product.name)
                    : (item.product.name?.en || item.product.name?.bn || item.product.name)
                  return (
                    <li key={item.product.slug} className="flex justify-between items-start gap-2 text-sm">
                      <span style={{ color: '#2C2316' }}>
                        {name}
                        <span className="ml-1" style={{ color: '#9e8f7a' }}>×{item.quantity}</span>
                      </span>
                      <span className="font-semibold whitespace-nowrap" style={{ color: '#2C2316' }}>৳{item.product.price * item.quantity}</span>
                    </li>
                  )
                })}
              </ul>

              <div className="flex flex-col gap-2 pt-4" style={{ borderTop: '1px solid rgba(44,35,22,0.08)' }}>
                <div className="flex justify-between text-sm" style={{ color: '#9e8f7a' }}>
                  <span>পণ্যের মূল্য</span><span>৳{cartTotal}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-sm" style={{ color: '#16a34a' }}>
                    <span className="flex-1 mr-2 truncate">ডিসকাউন্ট ({appliedDiscount?.discountName})</span>
                    <span className="whitespace-nowrap">-৳{discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm" style={{ color: '#9e8f7a' }}>
                  <span>ডেলিভারি চার্জ</span><span>৳{SHIPPING}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-3 mt-1" style={{ color: '#C4813A', borderTop: '1px solid rgba(44,35,22,0.08)' }}>
                  <span>মোট</span><span>৳{total}</span>
                </div>
              </div>

              {/* Coupon */}
              <div className="mt-5">
                <FieldLabel optional>কুপন কোড</FieldLabel>
                <div className="flex gap-2">
                  <input
                    value={couponCode} onChange={e => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="SAVE10"
                    className={`${inputCls} flex-1`} style={inputStyle}
                    onFocus={inputFocus} onBlur={inputBlur}
                  />
                  <button
                    type="button" onClick={handleApplyCoupon} disabled={applyingCoupon}
                    className="px-4 py-2.5 rounded-xl font-semibold text-sm whitespace-nowrap flex-shrink-0"
                    style={{ backgroundColor: '#2D5016', color: '#FAF7F0', border: 'none', cursor: 'pointer' }}
                  >
                    {applyingCoupon ? '...' : 'প্রয়োগ'}
                  </button>
                </div>
                {couponResult && (
                  <p className="mt-1.5 text-xs" style={{ color: couponResult.valid ? '#16a34a' : '#dc2626' }}>
                    {couponResult.valid ? `কুপন প্রয়োগ! সাশ্রয়: ৳${couponResult.discountAmount}` : couponResult.error}
                  </p>
                )}
                {autoDiscount && !couponResult?.valid && (
                  <p className="mt-1.5 text-xs" style={{ color: '#16a34a' }}>
                    অটো ডিসকাউন্ট: {autoDiscount.discountName} (-৳{autoDiscount.discountAmount})
                  </p>
                )}
              </div>

              {/* Payment */}
              <div className="flex items-center gap-3 mt-5 p-3.5 rounded-xl" style={{ backgroundColor: '#f7f3ed' }}>
                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#2D5016' }}>
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>
                <div>
                  <p className="m-0 text-sm font-semibold" style={{ color: '#2C2316' }}>ক্যাশ অন ডেলিভারি</p>
                  <p className="m-0 text-xs mt-0.5" style={{ color: '#9e8f7a' }}>পণ্য পাওয়ার পর পেমেন্ট করুন</p>
                </div>
              </div>

              {error && (
                <div className="mt-4 px-4 py-3 rounded-xl text-sm" style={{ backgroundColor: 'rgba(220,38,38,0.07)', border: '1px solid rgba(220,38,38,0.18)', color: '#dc2626' }}>
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={placing}
                className="mt-5 w-full py-3.5 rounded-xl font-bold text-base transition-opacity duration-200"
                style={{ backgroundColor: '#C4813A', color: '#FAF7F0', border: 'none', cursor: placing ? 'not-allowed' : 'pointer', opacity: placing ? 0.7 : 1 }}
              >
                {placing ? 'অর্ডার দেওয়া হচ্ছে...' : `অর্ডার দিন — ৳${total}`}
              </button>
            </Card>
          </div>

        </form>
      </div>
    </div>
  )
}
