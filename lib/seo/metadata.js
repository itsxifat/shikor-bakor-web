const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://shikorbakor.com'

export const baseMetadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'শিকড় বাকড় — প্রকৃতির ভেষজ শিকড়',
    template: '%s | শিকড় বাকড়',
  },
  description: 'বাংলাদেশের বিশুদ্ধ ভেষজ শিকড় — অশ্বগন্ধা, শতাবরী, ব্রাহ্মী, আদা, হলুদ। ১০০% প্রাকৃতিক, কোনো কৃত্রিম উপাদান নেই।',
  keywords: ['bengali herbs', 'ভেষজ শিকড়', 'ashwagandha', 'shatavari', 'brahmi', 'herbal roots bangladesh', 'shikor bakor', 'শিকড় বাকড়'],
  authors: [{ name: 'Shikor Bakor' }],
  creator: 'Shikor Bakor',
  publisher: 'Shikor Bakor',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    locale: 'bn_BD',
    alternateLocale: 'en_US',
    siteName: 'শিকড় বাকড়',
    images: [
      {
        url: '/images/brand/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'শিকড় বাকড় — প্রকৃতির ভেষজ শিকড়',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@shikorbakor',
  },
}
