import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'
import './rebuild.css'
import CursorProvider from '@/context/CursorProvider'
import { CartProvider } from '@/context/CartContext'
import Navbar from '@/components/Navbar'
import CartSlideOver from '@/components/CartSlideOver'
import Footer from '@/components/Footer'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'Midcenturist SA — Objects that carry decades of story',
  description:
    'Mid-century modern furniture and home décor. Curated, restored, and ready for your space.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="antialiased">
        <CartProvider>
          <CursorProvider>
            <Navbar />
            <CartSlideOver />
            <main>{children}</main>
            <Footer />
          </CursorProvider>
        </CartProvider>
      </body>
    </html>
  )
}
