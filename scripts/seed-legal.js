/**
 * Seed Terms & Conditions and Privacy Policy for Shikor Bakor.
 * Run: node --env-file=.env.local scripts/seed-legal.js
 */
const mongoose = require('mongoose')

const MONGODB_URI = process.env.MONGODB_URI
if (!MONGODB_URI) { console.error('Set MONGODB_URI in .env.local'); process.exit(1) }

const SectionSchema = new mongoose.Schema({
  title:   { bn: String, en: String },
  content: { bn: String, en: String },
}, { _id: true })

const LegalPageSchema = new mongoose.Schema({
  slug:        { type: String, unique: true, required: true },
  title:       { bn: String, en: String },
  sections:    [SectionSchema],
  lastUpdated: { type: Date, default: Date.now },
}, { timestamps: true })

const legalPages = [
  {
    slug: 'terms-and-conditions',
    title: {
      en: 'Terms & Conditions',
      bn: 'শর্তাবলী',
    },
    lastUpdated: new Date('2026-01-01'),
    sections: [
      {
        title: { en: 'Acceptance of Terms', bn: 'শর্তাবলী গ্রহণ' },
        content: {
          en: 'By accessing or using the Shikor Bakor website (shikorbakor.com) and purchasing our products, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our services. We reserve the right to update these terms at any time, and your continued use of the website constitutes acceptance of the revised terms.',
          bn: 'শিকড় বাকড়ের ওয়েবসাইট (shikorbakor.com) ব্যবহার করে এবং আমাদের পণ্য ক্রয় করে, আপনি এই শর্তাবলী মেনে নিতে সম্মত হচ্ছেন। যদি আপনি এই শর্তাবলীর কোনো অংশের সাথে একমত না হন, তাহলে অনুগ্রহ করে আমাদের সেবা ব্যবহার করবেন না। আমরা যেকোনো সময় এই শর্তাবলী আপডেট করার অধিকার রাখি এবং ওয়েবসাইটের ক্রমাগত ব্যবহার পরিবর্তিত শর্তাবলী গ্রহণ বলে গণ্য হবে।',
        },
      },
      {
        title: { en: 'Products & Descriptions', bn: 'পণ্য ও বিবরণ' },
        content: {
          en: 'Shikor Bakor offers 100% natural herbal root products sourced from Bangladesh. We strive to provide accurate descriptions and images for all products. However, slight variations in color and appearance may occur due to the natural quality of herbal ingredients and differences in device displays.\n\nAll product information provided on our website is for general informational purposes and does not constitute medical advice. Results may vary from person to person. We do not guarantee specific outcomes from the use of our products.',
          bn: 'শিকড় বাকড় বাংলাদেশ থেকে সংগ্রহ করা ১০০% প্রাকৃতিক ভেষজ শিকড়জাত পণ্য সরবরাহ করে। আমরা সকল পণ্যের সঠিক বিবরণ ও ছবি প্রদানের চেষ্টা করি। তবে ভেষজ উপাদানের প্রাকৃতিক গুণাগুণ এবং ডিভাইসের ডিসপ্লের পার্থক্যের কারণে রঙ ও চেহারায় সামান্য পার্থক্য হতে পারে।\n\nআমাদের ওয়েবসাইটে প্রদত্ত সকল পণ্যের তথ্য সাধারণ তথ্যের উদ্দেশ্যে প্রদান করা হয় এবং এটি চিকিৎসা পরামর্শ নয়। ফলাফল ব্যক্তি ভেদে ভিন্ন হতে পারে। আমরা আমাদের পণ্য ব্যবহার থেকে নির্দিষ্ট ফলাফলের নিশ্চয়তা দিই না।',
        },
      },
      {
        title: { en: 'Pricing & Payments', bn: 'মূল্য ও পেমেন্ট' },
        content: {
          en: 'All prices are listed in Bangladeshi Taka (BDT) and include applicable taxes. Prices are subject to change without prior notice. We currently accept Cash on Delivery (COD) as our primary payment method.\n\nOrders are confirmed upon placement. Payment is collected at the time of delivery. If you are unable to make the payment at delivery, please contact us at least 24 hours in advance to reschedule or cancel the order.',
          bn: 'সকল মূল্য বাংলাদেশি টাকায় (BDT) উল্লেখ করা হয়েছে এবং এতে প্রযোজ্য কর অন্তর্ভুক্ত। মূল্য পূর্ব নোটিশ ছাড়াই পরিবর্তন হতে পারে। আমরা বর্তমানে ক্যাশ অন ডেলিভারি (COD) গ্রহণ করি।\n\nঅর্ডার প্রদানের সাথে সাথে নিশ্চিত হয় এবং ডেলিভারির সময় পেমেন্ট সংগ্রহ করা হয়। ডেলিভারিতে পেমেন্ট করতে অক্ষম হলে, অর্ডার পুনর্নির্ধারণ বা বাতিল করতে কমপক্ষে ২৪ ঘণ্টা আগে আমাদের সাথে যোগাযোগ করুন।',
        },
      },
      {
        title: { en: 'Ordering & Delivery', bn: 'অর্ডার ও ডেলিভারি' },
        content: {
          en: 'Orders are processed within 1–2 business days. Delivery typically takes 3–7 business days depending on your location within Bangladesh. Delivery charges are calculated at checkout based on your district.\n\nWe deliver across Bangladesh through our trusted courier partner, Steadfast Courier. Once your order is dispatched, you will receive a tracking number via SMS or email. Shikor Bakor is not responsible for delays caused by the courier service, natural disasters, or circumstances beyond our control.',
          bn: 'অর্ডার ১–২ কার্যদিবসের মধ্যে প্রক্রিয়া করা হয়। আপনার অবস্থানের উপর নির্ভর করে ডেলিভারি সাধারণত ৩–৭ কার্যদিবসের মধ্যে হয়। ডেলিভারি চার্জ চেকআউটে আপনার জেলার ভিত্তিতে হিসাব করা হয়।\n\nআমরা আমাদের বিশ্বস্ত কুরিয়ার পার্টনার স্টেডফাস্ট কুরিয়ারের মাধ্যমে সারা বাংলাদেশে ডেলিভারি দিই। আপনার অর্ডার পাঠানো হলে, আপনি SMS বা ইমেইলে একটি ট্র্যাকিং নম্বর পাবেন। কুরিয়ার সেবার বিলম্ব, প্রাকৃতিক দুর্যোগ বা আমাদের নিয়ন্ত্রণের বাইরের পরিস্থিতির জন্য শিকড় বাকড় দায়ী নয়।',
        },
      },
      {
        title: { en: 'Returns & Refunds', bn: 'রিটার্ন ও রিফান্ড' },
        content: {
          en: 'Customer satisfaction is our priority. If you receive a damaged, defective, or incorrect product, please contact us within 48 hours of delivery with clear photos of the issue. We will arrange a free replacement or full refund.\n\nProducts that have been opened or used cannot be returned unless they are proven to be defective. Refunds are processed within 5–7 business days after approval. For refund requests, please email hello@shikorbakor.com with your order number and a description of the issue.',
          bn: 'গ্রাহক সন্তুষ্টি আমাদের সর্বোচ্চ অগ্রাধিকার। ডেলিভারির ৪৮ ঘণ্টার মধ্যে যদি ক্ষতিগ্রস্ত, ত্রুটিপূর্ণ বা ভুল পণ্য পান, তাহলে সমস্যার স্পষ্ট ছবিসহ আমাদের সাথে যোগাযোগ করুন। আমরা বিনামূল্যে পরিবর্তন বা সম্পূর্ণ অর্থ ফেরত দেব।\n\nখোলা বা ব্যবহৃত পণ্য ত্রুটিপূর্ণ প্রমাণিত না হলে ফেরত নেওয়া হবে না। অনুমোদনের পর ৫–৭ কার্যদিবসের মধ্যে রিফান্ড প্রক্রিয়া করা হয়। রিফান্ডের জন্য অর্ডার নম্বর ও সমস্যার বিবরণসহ hello@shikorbakor.com-এ ইমেইল করুন।',
        },
      },
      {
        title: { en: 'Health Disclaimer', bn: 'স্বাস্থ্য সংক্রান্ত দাবিত্যাগ' },
        content: {
          en: 'Our herbal products are natural dietary supplements intended to support general health and wellness. They are not intended to diagnose, treat, cure, or prevent any disease or medical condition.\n\nPlease consult a qualified healthcare professional before using our products if you are pregnant, breastfeeding, have an existing medical condition, or are taking prescription medications. Keep all products out of reach of children. Discontinue use and seek medical attention if you experience any adverse reactions.',
          bn: 'আমাদের ভেষজ পণ্যগুলি সাধারণ স্বাস্থ্য ও সুস্থতা সহায়তার জন্য প্রাকৃতিক খাদ্যতালিকা সাপ্লিমেন্ট। এগুলি কোনো রোগ বা চিকিৎসা অবস্থার নির্ণয়, চিকিৎসা, নিরাময় বা প্রতিরোধের উদ্দেশ্যে নয়।\n\nআপনি গর্ভবতী, স্তন্যদানকারী, কোনো বিদ্যমান চিকিৎসা অবস্থায় থাকলে বা প্রেসক্রিপশনের ওষুধ খাচ্ছেন, তাহলে আমাদের পণ্য ব্যবহারের আগে একজন যোগ্য স্বাস্থ্যসেবা পেশাদারের পরামর্শ নিন। সকল পণ্য শিশুদের নাগালের বাইরে রাখুন। কোনো পার্শ্বপ্রতিক্রিয়া অনুভব করলে ব্যবহার বন্ধ করুন এবং চিকিৎসকের পরামর্শ নিন।',
        },
      },
      {
        title: { en: 'Intellectual Property', bn: 'মেধাস্বত্ব' },
        content: {
          en: 'All content on this website, including but not limited to text, images, logos, product designs, graphics, and software, is the property of Shikor Bakor and is protected by applicable copyright and intellectual property laws in Bangladesh.\n\nYou may not reproduce, distribute, modify, transmit, or use any content from this website for commercial purposes without our express written permission. Unauthorized use of our brand name, logo, or any proprietary material may result in legal action.',
          bn: 'এই ওয়েবসাইটের সকল বিষয়বস্তু, যার মধ্যে টেক্সট, ছবি, লোগো, পণ্য ডিজাইন, গ্রাফিক্স এবং সফটওয়্যার অন্তর্ভুক্ত (তবে এতেই সীমাবদ্ধ নয়), শিকড় বাকড়ের সম্পত্তি এবং বাংলাদেশের প্রযোজ্য কপিরাইট ও মেধাস্বত্ব আইন দ্বারা সুরক্ষিত।\n\nআমাদের স্পষ্ট লিখিত অনুমতি ছাড়া এই ওয়েবসাইটের কোনো বিষয়বস্তু বাণিজ্যিক উদ্দেশ্যে পুনরুৎপাদন, বিতরণ, পরিবর্তন, প্রেরণ বা ব্যবহার করা যাবে না। আমাদের ব্র্যান্ড নাম, লোগো বা যেকোনো মালিকানা উপকরণের অননুমোদিত ব্যবহার আইনি ব্যবস্থার কারণ হতে পারে।',
        },
      },
      {
        title: { en: 'User Accounts', bn: 'ব্যবহারকারীর অ্যাকাউন্ট' },
        content: {
          en: 'When you create an account on our website, you are responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account. You agree to notify us immediately at hello@shikorbakor.com if you suspect any unauthorized use of your account.\n\nWe reserve the right to suspend or terminate accounts that violate these terms, engage in fraudulent activity, or are found to be providing false information.',
          bn: 'আমাদের ওয়েবসাইটে অ্যাকাউন্ট তৈরি করলে, আপনি আপনার লগইন তথ্যের গোপনীয়তা বজায় রাখার এবং আপনার অ্যাকাউন্টের অধীনে সংঘটিত সকল কার্যক্রমের জন্য দায়ী। আপনার অ্যাকাউন্টের কোনো অননুমোদিত ব্যবহার সন্দেহ হলে আপনি তাৎক্ষণিকভাবে hello@shikorbakor.com-এ আমাদের অবহিত করতে সম্মত হচ্ছেন।\n\nএই শর্তাবলী লঙ্ঘন করে, প্রতারণামূলক কার্যক্রমে জড়িত হয়, বা মিথ্যা তথ্য প্রদান করে এমন অ্যাকাউন্ট স্থগিত বা বাতিল করার অধিকার আমরা রাখি।',
        },
      },
      {
        title: { en: 'Limitation of Liability', bn: 'দায়বদ্ধতার সীমা' },
        content: {
          en: 'To the fullest extent permitted by law, Shikor Bakor shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our products or website, including but not limited to loss of profits, data, or goodwill.\n\nOur total liability for any claim arising from the use of our products shall not exceed the purchase price of the specific product that is the subject of the claim.',
          bn: 'আইন দ্বারা অনুমোদিত সর্বোচ্চ পরিমাণে, শিকড় বাকড় আমাদের পণ্য বা ওয়েবসাইট ব্যবহার থেকে উদ্ভূত কোনো পরোক্ষ, আকস্মিক, বিশেষ, ফলস্বরূপ বা শাস্তিমূলক ক্ষতির জন্য দায়ী থাকবে না, যার মধ্যে লাভ, ডেটা বা সুনামের ক্ষতি অন্তর্ভুক্ত (তবে এতেই সীমাবদ্ধ নয়)।\n\nআমাদের পণ্য ব্যবহার থেকে উদ্ভূত যেকোনো দাবির জন্য আমাদের মোট দায়বদ্ধতা দাবির বিষয়বস্তু নির্দিষ্ট পণ্যের ক্রয় মূল্যের বেশি হবে না।',
        },
      },
      {
        title: { en: 'Governing Law', bn: 'প্রযোজ্য আইন' },
        content: {
          en: 'These Terms and Conditions are governed by and construed in accordance with the laws of the People\'s Republic of Bangladesh. Any disputes arising out of or in connection with these terms shall be subject to the exclusive jurisdiction of the courts located in Dhaka, Bangladesh.\n\nIf any provision of these terms is found to be unenforceable, the remaining provisions shall continue in full force and effect.',
          bn: 'এই শর্তাবলী গণপ্রজাতন্ত্রী বাংলাদেশের আইন অনুযায়ী পরিচালিত ও ব্যাখ্যা করা হবে। এই শর্তাবলী থেকে উদ্ভূত বা সংযুক্ত যেকোনো বিরোধ ঢাকা, বাংলাদেশের আদালতের একচেটিয়া এখতিয়ারে পড়বে।\n\nযদি এই শর্তাবলীর কোনো বিধান অপ্রয়োগযোগ্য বলে পাওয়া যায়, তাহলে বাকি বিধানগুলি সম্পূর্ণ কার্যকর থাকবে।',
        },
      },
      {
        title: { en: 'Contact Us', bn: 'যোগাযোগ' },
        content: {
          en: 'If you have any questions, concerns, or feedback about these Terms and Conditions, please do not hesitate to contact us:\n\nEmail: hello@shikorbakor.com\nPhone: +880 1700-000000\nAddress: Dhaka, Bangladesh\n\nWe aim to respond to all enquiries within 2 business days.',
          bn: 'এই শর্তাবলী সম্পর্কে কোনো প্রশ্ন, উদ্বেগ বা মতামত থাকলে, অনুগ্রহ করে আমাদের সাথে যোগাযোগ করতে দ্বিধা করবেন না:\n\nইমেইল: hello@shikorbakor.com\nফোন: +880 1700-000000\nঠিকানা: ঢাকা, বাংলাদেশ\n\nআমরা সকল অনুসন্ধানে ২ কার্যদিবসের মধ্যে সাড়া দেওয়ার লক্ষ্য রাখি।',
        },
      },
    ],
  },
  {
    slug: 'privacy-policy',
    title: {
      en: 'Privacy Policy',
      bn: 'গোপনীয়তা নীতি',
    },
    lastUpdated: new Date('2026-01-01'),
    sections: [
      {
        title: { en: 'Introduction', bn: 'ভূমিকা' },
        content: {
          en: 'Shikor Bakor ("we", "us", or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, store, and protect your personal information when you visit our website (shikorbakor.com) or purchase our products.\n\nBy using our services, you consent to the collection and use of information as described in this policy. Please read this policy carefully and contact us if you have any questions.',
          bn: 'শিকড় বাকড় ("আমরা", "আমাদের") আপনার গোপনীয়তা রক্ষায় প্রতিশ্রুতিবদ্ধ। এই গোপনীয়তা নীতি ব্যাখ্যা করে যে আপনি আমাদের ওয়েবসাইট (shikorbakor.com) পরিদর্শন করলে বা আমাদের পণ্য ক্রয় করলে আমরা কীভাবে আপনার ব্যক্তিগত তথ্য সংগ্রহ, ব্যবহার, সংরক্ষণ ও সুরক্ষা করি।\n\nআমাদের সেবা ব্যবহার করে, আপনি এই নীতিতে বর্ণিত তথ্য সংগ্রহ ও ব্যবহারে সম্মতি দিচ্ছেন। অনুগ্রহ করে এই নীতি মনোযোগ দিয়ে পড়ুন এবং কোনো প্রশ্ন থাকলে আমাদের সাথে যোগাযোগ করুন।',
        },
      },
      {
        title: { en: 'Information We Collect', bn: 'আমরা যে তথ্য সংগ্রহ করি' },
        content: {
          en: 'We collect two types of information:\n\nInformation You Provide: When you create an account, place an order, or contact us, you provide us with information such as your full name, email address, phone number, delivery address, and order details.\n\nAutomatically Collected Information: When you browse our website, we automatically collect certain technical data including your IP address, browser type and version, pages visited, time spent on pages, and referring website. This data is collected through cookies and similar technologies.',
          bn: 'আমরা দুই ধরনের তথ্য সংগ্রহ করি:\n\nআপনার প্রদত্ত তথ্য: আপনি অ্যাকাউন্ট তৈরি, অর্ডার বা আমাদের সাথে যোগাযোগ করলে আপনি আমাদের তথ্য দেন, যেমন আপনার পূর্ণ নাম, ইমেইল ঠিকানা, ফোন নম্বর, ডেলিভারি ঠিকানা এবং অর্ডারের বিবরণ।\n\nস্বয়ংক্রিয়ভাবে সংগ্রহিত তথ্য: আপনি আমাদের ওয়েবসাইট ব্রাউজ করলে আমরা স্বয়ংক্রিয়ভাবে কিছু প্রযুক্তিগত তথ্য সংগ্রহ করি, যার মধ্যে আপনার আইপি ঠিকানা, ব্রাউজারের ধরন ও সংস্করণ, পরিদর্শন করা পেজ, পেজে ব্যয় করা সময় এবং রেফারিং ওয়েবসাইট অন্তর্ভুক্ত। এই তথ্য কুকি ও অনুরূপ প্রযুক্তির মাধ্যমে সংগ্রহ করা হয়।',
        },
      },
      {
        title: { en: 'How We Use Your Information', bn: 'আমরা আপনার তথ্য কীভাবে ব্যবহার করি' },
        content: {
          en: 'We use the information we collect for the following purposes:\n\n• To process and fulfill your orders and send order confirmations and updates\n• To communicate with you about your account, purchases, and customer service inquiries\n• To send you promotional emails about new products or offers (only if you have opted in)\n• To improve and personalize our website experience\n• To detect and prevent fraudulent transactions and ensure platform security\n• To comply with legal obligations and resolve disputes',
          bn: 'আমরা সংগৃহীত তথ্য নিম্নলিখিত উদ্দেশ্যে ব্যবহার করি:\n\n• আপনার অর্ডার প্রক্রিয়া ও পূরণ করতে এবং অর্ডার নিশ্চিতকরণ ও আপডেট পাঠাতে\n• আপনার অ্যাকাউন্ট, ক্রয় এবং গ্রাহক সেবার অনুসন্ধান সম্পর্কে আপনার সাথে যোগাযোগ করতে\n• নতুন পণ্য বা অফার সম্পর্কে প্রচারমূলক ইমেইল পাঠাতে (শুধুমাত্র আপনি সম্মতি দিলে)\n• আমাদের ওয়েবসাইটের অভিজ্ঞতা উন্নত ও ব্যক্তিগতকৃত করতে\n• প্রতারণামূলক লেনদেন শনাক্ত ও প্রতিরোধ করতে এবং প্ল্যাটফর্মের নিরাপত্তা নিশ্চিত করতে\n• আইনি বাধ্যবাধকতা মেনে চলতে এবং বিরোধ নিষ্পত্তি করতে',
        },
      },
      {
        title: { en: 'Information Sharing', bn: 'তথ্য ভাগাভাগি' },
        content: {
          en: 'We do not sell, rent, or trade your personal information to third parties for their marketing purposes. Your data is handled with the utmost care and only shared in the following limited circumstances:\n\nDelivery Partners: We share your name, phone number, and delivery address with Steadfast Courier solely to fulfill your order. They are not authorized to use your data for any other purpose.\n\nLegal Requirements: We may disclose your information if required by law, court order, or government authority, or to protect the rights, property, or safety of Shikor Bakor or our customers.',
          bn: 'আমরা তৃতীয় পক্ষের বিপণনের উদ্দেশ্যে আপনার ব্যক্তিগত তথ্য বিক্রি, ভাড়া বা বিনিময় করি না। আপনার ডেটা সর্বোচ্চ যত্নে পরিচালিত হয় এবং শুধুমাত্র নিম্নলিখিত সীমিত পরিস্থিতিতে ভাগাভাগি করা হয়:\n\nডেলিভারি পার্টনার: আপনার অর্ডার পূরণের একমাত্র উদ্দেশ্যে আমরা স্টেডফাস্ট কুরিয়ারের সাথে আপনার নাম, ফোন নম্বর এবং ডেলিভারি ঠিকানা ভাগ করি। তারা অন্য কোনো উদ্দেশ্যে আপনার ডেটা ব্যবহার করার অনুমোদিত নয়।\n\nআইনি প্রয়োজনীয়তা: আইন, আদালতের আদেশ বা সরকারি কর্তৃপক্ষ দ্বারা প্রয়োজন হলে, বা শিকড় বাকড় বা আমাদের গ্রাহকদের অধিকার, সম্পত্তি বা নিরাপত্তা রক্ষার জন্য আমরা আপনার তথ্য প্রকাশ করতে পারি।',
        },
      },
      {
        title: { en: 'Data Security', bn: 'ডেটা নিরাপত্তা' },
        content: {
          en: 'We take the security of your personal information seriously and implement appropriate technical and organizational measures to protect it against unauthorized access, accidental loss, alteration, or disclosure.\n\nYour account is protected by a password of your choosing. We encourage you to use a strong, unique password and to never share it with anyone. We use HTTPS encryption to secure data transmitted between your browser and our servers.\n\nPlease note that no method of data transmission or storage is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.',
          bn: 'আমরা আপনার ব্যক্তিগত তথ্যের নিরাপত্তাকে গুরুত্বের সাথে নিই এবং অননুমোদিত অ্যাক্সেস, আকস্মিক ক্ষতি, পরিবর্তন বা প্রকাশের বিরুদ্ধে সুরক্ষার জন্য উপযুক্ত প্রযুক্তিগত ও সাংগঠনিক ব্যবস্থা গ্রহণ করি।\n\nআপনার অ্যাকাউন্ট আপনার বেছে নেওয়া পাসওয়ার্ড দ্বারা সুরক্ষিত। আমরা একটি শক্তিশালী, অনন্য পাসওয়ার্ড ব্যবহার করতে এবং কখনো কারো সাথে ভাগ না করার পরামর্শ দিই। আপনার ব্রাউজার এবং আমাদের সার্ভারের মধ্যে প্রেরিত ডেটা সুরক্ষিত করতে আমরা HTTPS এনক্রিপশন ব্যবহার করি।\n\nঅনুগ্রহ করে মনে রাখবেন যে ডেটা ট্রান্সমিশন বা স্টোরেজের কোনো পদ্ধতি ১০০% নিরাপদ নয়। আমরা আপনার তথ্য সুরক্ষার চেষ্টা করলেও, পরম নিরাপত্তার নিশ্চয়তা দিতে পারি না।',
        },
      },
      {
        title: { en: 'Cookies', bn: 'কুকি' },
        content: {
          en: 'Our website uses cookies — small text files stored on your device — to improve your browsing experience. We use the following types of cookies:\n\nEssential Cookies: Required for the website to function, such as keeping you logged in or maintaining your shopping cart.\n\nAnalytical Cookies: Help us understand how visitors interact with our website so we can improve it. These are anonymous and aggregated.\n\nYou can control or delete cookies through your browser settings at any time. Disabling essential cookies may affect website functionality. We do not use advertising or third-party tracking cookies.',
          bn: 'আমাদের ওয়েবসাইট আপনার ব্রাউজিং অভিজ্ঞতা উন্নত করতে কুকি — আপনার ডিভাইসে সংরক্ষিত ছোট টেক্সট ফাইল — ব্যবহার করে। আমরা নিম্নলিখিত ধরনের কুকি ব্যবহার করি:\n\nঅপরিহার্য কুকি: ওয়েবসাইটের কার্যকারিতার জন্য প্রয়োজনীয়, যেমন আপনাকে লগড ইন রাখা বা আপনার শপিং কার্ট বজায় রাখা।\n\nবিশ্লেষণাত্মক কুকি: দর্শকরা আমাদের ওয়েবসাইটের সাথে কীভাবে যোগাযোগ করেন তা বুঝতে সাহায্য করে যাতে আমরা এটি উন্নত করতে পারি। এগুলি বেনামী ও সমষ্টিগত।\n\nআপনি যেকোনো সময় আপনার ব্রাউজার সেটিংসের মাধ্যমে কুকি নিয়ন্ত্রণ বা মুছতে পারেন। অপরিহার্য কুকি নিষ্ক্রিয় করলে ওয়েবসাইটের কার্যকারিতা প্রভাবিত হতে পারে। আমরা বিজ্ঞাপন বা তৃতীয় পক্ষের ট্র্যাকিং কুকি ব্যবহার করি না।',
        },
      },
      {
        title: { en: 'Your Rights', bn: 'আপনার অধিকার' },
        content: {
          en: 'You have the following rights regarding your personal data:\n\n• Right to Access: You can request a copy of the personal information we hold about you.\n• Right to Correction: You can update incorrect or incomplete information by logging into your account or contacting us.\n• Right to Deletion: You can request the deletion of your account and associated personal data. We will process this within 30 days.\n• Right to Opt-Out: You can unsubscribe from marketing emails at any time using the unsubscribe link in our emails.\n\nTo exercise any of these rights, please email hello@shikorbakor.com.',
          bn: 'আপনার ব্যক্তিগত ডেটা সম্পর্কে আপনার নিম্নলিখিত অধিকার রয়েছে:\n\n• অ্যাক্সেসের অধিকার: আমরা আপনার সম্পর্কে যে ব্যক্তিগত তথ্য রাখি তার একটি কপি আপনি অনুরোধ করতে পারেন।\n• সংশোধনের অধিকার: আপনার অ্যাকাউন্টে লগইন করে বা আমাদের সাথে যোগাযোগ করে ভুল বা অসম্পূর্ণ তথ্য আপডেট করতে পারেন।\n• মুছে ফেলার অধিকার: আপনি আপনার অ্যাকাউন্ট এবং সংশ্লিষ্ট ব্যক্তিগত ডেটা মুছে ফেলার অনুরোধ করতে পারেন। আমরা ৩০ দিনের মধ্যে এটি প্রক্রিয়া করব।\n• অপ্ট-আউটের অধিকার: আমাদের ইমেইলে আনসাবস্ক্রাইব লিংক ব্যবহার করে যেকোনো সময় বিপণন ইমেইল থেকে সরে আসতে পারেন।\n\nএই অধিকারগুলির যেকোনোটি প্রয়োগ করতে hello@shikorbakor.com-এ ইমেইল করুন।',
        },
      },
      {
        title: { en: "Children's Privacy", bn: 'শিশুদের গোপনীয়তা' },
        content: {
          en: 'Our website and products are not directed to children under the age of 13. We do not knowingly collect personal information from children. If you are a parent or guardian and believe that your child has provided us with personal information, please contact us immediately at hello@shikorbakor.com and we will take steps to remove the information from our systems.',
          bn: 'আমাদের ওয়েবসাইট ও পণ্য ১৩ বছরের কম বয়সী শিশুদের জন্য নির্দেশিত নয়। আমরা জেনেশুনে শিশুদের কাছ থেকে ব্যক্তিগত তথ্য সংগ্রহ করি না। যদি আপনি একজন অভিভাবক হন এবং বিশ্বাস করেন যে আপনার সন্তান আমাদের ব্যক্তিগত তথ্য দিয়েছে, তাহলে অনুগ্রহ করে তাৎক্ষণিকভাবে hello@shikorbakor.com-এ যোগাযোগ করুন এবং আমরা আমাদের সিস্টেম থেকে তথ্য সরানোর ব্যবস্থা নেব।',
        },
      },
      {
        title: { en: 'Changes to This Policy', bn: 'এই নীতির পরিবর্তন' },
        content: {
          en: 'We may update this Privacy Policy periodically to reflect changes in our practices, technology, legal requirements, or other factors. When we make significant changes, we will update the "Last Updated" date at the top of this page and, where appropriate, notify you via email.\n\nWe encourage you to review this Privacy Policy whenever you visit our website to stay informed about how we protect your information. Your continued use of our services after any changes constitutes acceptance of the updated policy.',
          bn: 'আমরা আমাদের অনুশীলন, প্রযুক্তি, আইনি প্রয়োজনীয়তা বা অন্যান্য কারণে পরিবর্তন প্রতিফলিত করতে সময়ে সময়ে এই গোপনীয়তা নীতি আপডেট করতে পারি। উল্লেখযোগ্য পরিবর্তন করলে আমরা এই পেজের শীর্ষে "সর্বশেষ আপডেট" তারিখ আপডেট করব এবং যথাযথ ক্ষেত্রে ইমেইলের মাধ্যমে আপনাকে জানাব।\n\nআপনার তথ্য সুরক্ষা সম্পর্কে অবগত থাকতে আমাদের ওয়েবসাইট পরিদর্শনের সময় এই গোপনীয়তা নীতি পর্যালোচনা করার পরামর্শ দিই। কোনো পরিবর্তনের পরে আমাদের সেবার ক্রমাগত ব্যবহার আপডেট নীতি গ্রহণ বলে গণ্য হবে।',
        },
      },
      {
        title: { en: 'Contact Us', bn: 'যোগাযোগ' },
        content: {
          en: 'If you have any questions, concerns, or requests regarding this Privacy Policy or how we handle your personal data, please contact us:\n\nEmail: hello@shikorbakor.com\nPhone: +880 1700-000000\nAddress: Dhaka, Bangladesh\n\nWe are committed to addressing your privacy concerns and will respond to all enquiries within 2 business days.',
          bn: 'এই গোপনীয়তা নীতি বা আমরা আপনার ব্যক্তিগত ডেটা কীভাবে পরিচালনা করি সে সম্পর্কে কোনো প্রশ্ন, উদ্বেগ বা অনুরোধ থাকলে, অনুগ্রহ করে আমাদের সাথে যোগাযোগ করুন:\n\nইমেইল: hello@shikorbakor.com\nফোন: +880 1700-000000\nঠিকানা: ঢাকা, বাংলাদেশ\n\nআমরা আপনার গোপনীয়তা সংক্রান্ত উদ্বেগ সমাধানে প্রতিশ্রুতিবদ্ধ এবং সকল অনুসন্ধানে ২ কার্যদিবসের মধ্যে সাড়া দেব।',
        },
      },
    ],
  },
]

async function seed() {
  await mongoose.connect(MONGODB_URI)
  console.log('Connected to MongoDB')

  const LegalPage = mongoose.model('LegalPage', LegalPageSchema)

  for (const page of legalPages) {
    await LegalPage.findOneAndUpdate(
      { slug: page.slug },
      page,
      { upsert: true, returnDocument: 'after' }
    )
    console.log(`  legal: ${page.slug}`)
  }

  console.log('\nLegal seed complete.')
  await mongoose.disconnect()
}

seed().catch(err => { console.error(err); process.exit(1) })
