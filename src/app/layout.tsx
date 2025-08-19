// src/app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/context/CartContext'
import { Toaster } from 'react-hot-toast';
const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'iPhone Store - Cửa hàng iPhone chính hãng',
  description: 'Mua iPhone chính hãng với giá tốt nhất. Bảo hành 12 tháng.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body className={inter.className}>
        <CartProvider>
          {children}
          <Toaster position="top-right" reverseOrder={false} />
        </CartProvider>
      </body>
    </html>
  )
}