// Email HTML templates — all inline CSS for Gmail compatibility
// Brand colors: forest #2D5016, terracotta #C4813A, cream #FAF7F0, warmBrown #2C2316

function baseLayout(bodyContent, previewText = '') {
  return `<!DOCTYPE html>
<html lang="bn" dir="ltr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<title>শিকড় বাকড়</title>
<!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
</head>
<body style="margin:0;padding:0;background-color:#f4f1eb;font-family:Arial,sans-serif;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
${previewText ? `<div style="display:none;font-size:1px;color:#fefefe;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">${previewText}</div>` : ''}
<table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color:#f4f1eb;">
  <tr>
    <td align="center" style="padding:32px 16px;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width:600px;width:100%;">
        <!-- Header -->
        <tr>
          <td style="background-color:#2D5016;padding:24px 32px;border-radius:12px 12px 0 0;">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
              <tr>
                <td>
                  <p style="margin:0;color:#FAF7F0;font-size:22px;font-weight:700;letter-spacing:-0.3px;">শিকড় বাকড়</p>
                  <p style="margin:4px 0 0;color:rgba(250,247,240,0.7);font-size:12px;">প্রকৃতির শিকড়ে, আরোগ্যের পথ</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <!-- Body -->
        <tr>
          <td style="background-color:#ffffff;padding:32px;border-radius:0 0 12px 12px;">
            ${bodyContent}
            <!-- Footer -->
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-top:32px;border-top:1px solid #e8e3da;">
              <tr>
                <td style="padding-top:24px;text-align:center;">
                  <p style="margin:0;color:#9e8f7a;font-size:12px;line-height:1.6;">
                    আপনি এই ইমেইলটি পাচ্ছেন কারণ আপনি শিকড় বাকড়ে একটি অ্যাকাউন্ট তৈরি করেছেন বা একটি অর্ডার দিয়েছেন।
                  </p>
                  <p style="margin:8px 0 0;color:#9e8f7a;font-size:11px;">
                    © 2026 শিকড় বাকড়। সকল অধিকার সংরক্ষিত।
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`
}

// ── Verify Email ──────────────────────────────────────────────────────────────
export function verifyEmailTemplate(name, verifyUrl) {
  const body = `
    <h1 style="margin:0 0 8px;color:#2D5016;font-size:24px;font-weight:700;">ইমেইল যাচাই করুন</h1>
    <p style="margin:0 0 24px;color:#2C2316;font-size:15px;line-height:1.7;">
      নমস্কার ${name},<br>
      শিকড় বাকড়ে স্বাগতম! আপনার অ্যাকাউন্ট সক্রিয় করতে নিচের বোতামে ক্লিক করুন।
    </p>
    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
      <tr>
        <td style="border-radius:8px;background-color:#C4813A;">
          <a href="${verifyUrl}" style="display:inline-block;padding:14px 28px;color:#ffffff;font-size:15px;font-weight:600;text-decoration:none;border-radius:8px;">
            ইমেইল যাচাই করুন
          </a>
        </td>
      </tr>
    </table>
    <p style="margin:24px 0 0;color:#9e8f7a;font-size:13px;line-height:1.6;">
      যদি বোতামটি কাজ না করে, এই লিংকটি কপি করে ব্রাউজারে পেস্ট করুন:<br>
      <a href="${verifyUrl}" style="color:#C4813A;word-break:break-all;">${verifyUrl}</a>
    </p>
    <p style="margin:16px 0 0;color:#9e8f7a;font-size:13px;">
      এই লিংকটি ২৪ ঘণ্টা বৈধ।
    </p>
  `
  return {
    html: baseLayout(body, 'শিকড় বাকড়ে আপনার অ্যাকাউন্ট সক্রিয় করুন'),
    text: `শিকড় বাকড়ে স্বাগতম, ${name}!\n\nআপনার ইমেইল যাচাই করুন:\n${verifyUrl}\n\nএই লিংকটি ২৪ ঘণ্টা বৈধ।\n\n© 2026 শিকড় বাকড়`,
  }
}

// ── Reset Password ────────────────────────────────────────────────────────────
export function resetPasswordTemplate(name, resetUrl) {
  const body = `
    <h1 style="margin:0 0 8px;color:#2D5016;font-size:24px;font-weight:700;">পাসওয়ার্ড রিসেট</h1>
    <p style="margin:0 0 24px;color:#2C2316;font-size:15px;line-height:1.7;">
      নমস্কার ${name},<br>
      আপনার পাসওয়ার্ড রিসেটের অনুরোধ পেয়েছি। নিচের বোতামে ক্লিক করে নতুন পাসওয়ার্ড সেট করুন।
    </p>
    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
      <tr>
        <td style="border-radius:8px;background-color:#C4813A;">
          <a href="${resetUrl}" style="display:inline-block;padding:14px 28px;color:#ffffff;font-size:15px;font-weight:600;text-decoration:none;border-radius:8px;">
            নতুন পাসওয়ার্ড সেট করুন
          </a>
        </td>
      </tr>
    </table>
    <p style="margin:24px 0 0;color:#9e8f7a;font-size:13px;line-height:1.6;">
      যদি বোতামটি কাজ না করে, এই লিংকটি কপি করুন:<br>
      <a href="${resetUrl}" style="color:#C4813A;word-break:break-all;">${resetUrl}</a>
    </p>
    <p style="margin:16px 0 0;color:#9e8f7a;font-size:13px;">
      এই লিংকটি ১ ঘণ্টা বৈধ। আপনি যদি এই অনুরোধ না করে থাকেন, এই ইমেইলটি উপেক্ষা করুন।
    </p>
  `
  return {
    html: baseLayout(body, 'আপনার শিকড় বাকড় অ্যাকাউন্টের পাসওয়ার্ড রিসেট করুন'),
    text: `নমস্কার ${name},\n\nআপনার পাসওয়ার্ড রিসেট করুন:\n${resetUrl}\n\nএই লিংকটি ১ ঘণ্টা বৈধ।\n\n© 2026 শিকড় বাকড়`,
  }
}

// ── Order Confirmation ────────────────────────────────────────────────────────
export function orderConfirmationTemplate(order, lang = 'bn') {
  const isBn = lang === 'bn'

  const itemRows = (order.items || []).map(item => `
    <tr>
      <td style="padding:10px 12px;border-bottom:1px solid #f0ebe3;color:#2C2316;font-size:14px;">${isBn ? (item.name?.bn || item.name?.en) : (item.name?.en || item.name?.bn)}</td>
      <td style="padding:10px 12px;border-bottom:1px solid #f0ebe3;color:#2C2316;font-size:14px;text-align:center;">${item.quantity}</td>
      <td style="padding:10px 12px;border-bottom:1px solid #f0ebe3;color:#2C2316;font-size:14px;text-align:right;">৳${item.price}</td>
      <td style="padding:10px 12px;border-bottom:1px solid #f0ebe3;color:#2C2316;font-size:14px;text-align:right;">৳${item.subtotal}</td>
    </tr>
  `).join('')

  const body = `
    <h1 style="margin:0 0 4px;color:#2D5016;font-size:24px;font-weight:700;">${isBn ? 'অর্ডার নিশ্চিত হয়েছে' : 'Order Confirmed'}</h1>
    <p style="margin:0 0 24px;color:#9e8f7a;font-size:14px;">${isBn ? 'অর্ডার নম্বর' : 'Order Number'}: <strong style="color:#C4813A;">${order.orderNumber}</strong></p>

    <p style="margin:0 0 24px;color:#2C2316;font-size:15px;line-height:1.7;">
      ${isBn ? `নমস্কার ${order.customer?.name || ''},` : `Dear ${order.customer?.name || ''},`}<br>
      ${isBn ? 'আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে। শীঘ্রই আপনার সাথে যোগাযোগ করা হবে।' : 'Your order has been received successfully. We will contact you soon.'}
    </p>

    <!-- Items table -->
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="border-collapse:collapse;border-radius:8px;overflow:hidden;border:1px solid #e8e3da;">
      <thead>
        <tr style="background-color:#f7f3ed;">
          <th style="padding:10px 12px;text-align:left;color:#9e8f7a;font-size:12px;font-weight:600;text-transform:uppercase;">${isBn ? 'পণ্য' : 'Product'}</th>
          <th style="padding:10px 12px;text-align:center;color:#9e8f7a;font-size:12px;font-weight:600;text-transform:uppercase;">${isBn ? 'পরিমাণ' : 'Qty'}</th>
          <th style="padding:10px 12px;text-align:right;color:#9e8f7a;font-size:12px;font-weight:600;text-transform:uppercase;">${isBn ? 'দাম' : 'Price'}</th>
          <th style="padding:10px 12px;text-align:right;color:#9e8f7a;font-size:12px;font-weight:600;text-transform:uppercase;">${isBn ? 'মোট' : 'Total'}</th>
        </tr>
      </thead>
      <tbody>${itemRows}</tbody>
    </table>

    <!-- Totals -->
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-top:16px;">
      ${order.discountAmount > 0 ? `<tr><td style="padding:4px 0;color:#9e8f7a;font-size:14px;">${isBn ? 'ডিসকাউন্ট' : 'Discount'}</td><td style="padding:4px 0;color:#4ade80;font-size:14px;text-align:right;">-৳${order.discountAmount}</td></tr>` : ''}
      <tr><td style="padding:4px 0;color:#9e8f7a;font-size:14px;">${isBn ? 'ডেলিভারি চার্জ' : 'Shipping'}</td><td style="padding:4px 0;color:#2C2316;font-size:14px;text-align:right;">৳${order.shippingCost || 60}</td></tr>
      <tr><td style="padding:8px 0 0;color:#2D5016;font-size:16px;font-weight:700;border-top:1px solid #e8e3da;">${isBn ? 'মোট পরিশোধযোগ্য' : 'Total Payable'}</td><td style="padding:8px 0 0;color:#C4813A;font-size:16px;font-weight:700;text-align:right;border-top:1px solid #e8e3da;">৳${order.total}</td></tr>
    </table>

    <!-- Shipping Address -->
    <div style="margin-top:24px;padding:16px;background-color:#f7f3ed;border-radius:8px;">
      <p style="margin:0 0 8px;color:#9e8f7a;font-size:12px;font-weight:600;text-transform:uppercase;">${isBn ? 'ডেলিভারি ঠিকানা' : 'Delivery Address'}</p>
      <p style="margin:0;color:#2C2316;font-size:14px;line-height:1.7;">
        ${order.shippingAddress?.name || ''}<br>
        ${order.shippingAddress?.phone || ''}<br>
        ${order.shippingAddress?.address || ''}, ${order.shippingAddress?.city || ''}, ${order.shippingAddress?.district || ''}
      </p>
    </div>

    <p style="margin:24px 0 0;color:#9e8f7a;font-size:13px;">
      ${isBn ? 'পেমেন্ট পদ্ধতি: ক্যাশ অন ডেলিভারি (পণ্য পাওয়ার পরে পেমেন্ট করুন)' : 'Payment: Cash on Delivery (Pay when you receive the package)'}
    </p>
  `
  const textItems = (order.items || []).map(i => `- ${isBn ? (i.name?.bn || i.name?.en) : (i.name?.en || i.name?.bn)} x${i.quantity} = ৳${i.subtotal}`).join('\n')
  return {
    html: baseLayout(body, `${isBn ? 'আপনার অর্ডার নিশ্চিত হয়েছে' : 'Order Confirmed'} - ${order.orderNumber}`),
    text: `${isBn ? 'অর্ডার নিশ্চিত' : 'Order Confirmed'}: ${order.orderNumber}\n\n${textItems}\n\n${isBn ? 'মোট' : 'Total'}: ৳${order.total}\n\n© 2026 শিকড় বাকড়`,
  }
}

// ── Order Status Update ───────────────────────────────────────────────────────
const statusLabels = {
  bn: { pending: 'অপেক্ষমাণ', confirmed: 'নিশ্চিত', processing: 'প্রক্রিয়াকরণ', shipped: 'পাঠানো হয়েছে', delivered: 'বিতরণ হয়েছে', cancelled: 'বাতিল' },
  en: { pending: 'Pending', confirmed: 'Confirmed', processing: 'Processing', shipped: 'Shipped', delivered: 'Delivered', cancelled: 'Cancelled' },
}

export function orderStatusUpdateTemplate(order, newStatus, lang = 'bn') {
  const isBn = lang === 'bn'
  const statusText = statusLabels[lang]?.[newStatus] || newStatus

  const body = `
    <h1 style="margin:0 0 4px;color:#2D5016;font-size:24px;font-weight:700;">${isBn ? 'অর্ডার আপডেট' : 'Order Update'}</h1>
    <p style="margin:0 0 24px;color:#9e8f7a;font-size:14px;">${isBn ? 'অর্ডার নম্বর' : 'Order Number'}: <strong style="color:#C4813A;">${order.orderNumber}</strong></p>

    <p style="margin:0 0 24px;color:#2C2316;font-size:15px;line-height:1.7;">
      ${isBn ? `নমস্কার ${order.customer?.name || ''},` : `Dear ${order.customer?.name || ''},`}<br>
      ${isBn ? `আপনার অর্ডারের অবস্থা আপডেট হয়েছে।` : `Your order status has been updated.`}
    </p>

    <div style="padding:20px;background-color:#f7f3ed;border-radius:8px;border-left:4px solid #C4813A;">
      <p style="margin:0;color:#9e8f7a;font-size:13px;">${isBn ? 'বর্তমান অবস্থা' : 'Current Status'}</p>
      <p style="margin:4px 0 0;color:#C4813A;font-size:20px;font-weight:700;">${statusText}</p>
    </div>
  `
  return {
    html: baseLayout(body, `${isBn ? 'অর্ডার আপডেট' : 'Order Update'}: ${statusText}`),
    text: `${isBn ? 'অর্ডার আপডেট' : 'Order Update'} - ${order.orderNumber}\n\n${isBn ? 'অবস্থা' : 'Status'}: ${statusText}\n\n© 2026 শিকড় বাকড়`,
  }
}

// ── Order Shipped ─────────────────────────────────────────────────────────────
export function orderShippedTemplate(order, trackingCode, lang = 'bn') {
  const isBn = lang === 'bn'

  const body = `
    <h1 style="margin:0 0 4px;color:#2D5016;font-size:24px;font-weight:700;">${isBn ? 'আপনার পণ্য পাঠানো হয়েছে' : 'Your Order Has Been Shipped'}</h1>
    <p style="margin:0 0 24px;color:#9e8f7a;font-size:14px;">${isBn ? 'অর্ডার নম্বর' : 'Order Number'}: <strong style="color:#C4813A;">${order.orderNumber}</strong></p>

    <p style="margin:0 0 24px;color:#2C2316;font-size:15px;line-height:1.7;">
      ${isBn ? `নমস্কার ${order.customer?.name || ''},` : `Dear ${order.customer?.name || ''},`}<br>
      ${isBn ? 'আপনার অর্ডারটি কুরিয়ারে পাঠানো হয়েছে। শীঘ্রই আপনার কাছে পৌঁছাবে।' : 'Your order has been dispatched. It will reach you soon.'}
    </p>

    ${trackingCode ? `
    <div style="padding:20px;background-color:#f7f3ed;border-radius:8px;text-align:center;">
      <p style="margin:0;color:#9e8f7a;font-size:13px;">${isBn ? 'ট্র্যাকিং কোড (Steadfast)' : 'Tracking Code (Steadfast)'}</p>
      <p style="margin:8px 0 0;color:#2D5016;font-size:22px;font-weight:700;letter-spacing:2px;">${trackingCode}</p>
    </div>
    ` : ''}

    <div style="margin-top:24px;padding:16px;background-color:#f7f3ed;border-radius:8px;">
      <p style="margin:0 0 8px;color:#9e8f7a;font-size:12px;font-weight:600;text-transform:uppercase;">${isBn ? 'ডেলিভারি ঠিকানা' : 'Delivery Address'}</p>
      <p style="margin:0;color:#2C2316;font-size:14px;line-height:1.7;">
        ${order.shippingAddress?.name || ''}<br>
        ${order.shippingAddress?.phone || ''}<br>
        ${order.shippingAddress?.address || ''}, ${order.shippingAddress?.city || ''}, ${order.shippingAddress?.district || ''}
      </p>
    </div>
  `
  return {
    html: baseLayout(body, `${isBn ? 'আপনার পণ্য রওনা দিয়েছে' : 'Your order is on the way'} - ${order.orderNumber}`),
    text: `${isBn ? 'অর্ডার পাঠানো হয়েছে' : 'Order Shipped'} - ${order.orderNumber}\n${trackingCode ? `\n${isBn ? 'ট্র্যাকিং কোড' : 'Tracking Code'}: ${trackingCode}` : ''}\n\n© 2026 শিকড় বাকড়`,
  }
}
