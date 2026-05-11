import { Hind_Siliguri } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/lib/context/LanguageContext'
import { CartProvider } from '@/lib/context/CartContext'
import AuthProvider from '@/components/auth/AuthProvider'
import { baseMetadata } from '@/lib/seo/metadata'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hind',
  display: 'swap',
})

export const metadata = baseMetadata

export default function RootLayout({ children }) {
  return (
    <html lang="bn" className={hindSiliguri.variable}>
      <body className="font-bengali bg-cream text-warmBrown antialiased">
        <AuthProvider>
          <LanguageProvider>
            <CartProvider>
              <Navbar />
              <main>{children}</main>
              <Footer />
            </CartProvider>
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
