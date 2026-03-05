import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'
import { cn } from '@/lib/utils'
import { CartProvider } from '@/context/CartContext'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })

export const metadata: Metadata = {
  title: 'DOPE | Premium Food',
  description: 'Experience the best food in town. Ordered online, delivered fresh.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={cn(inter.variable, outfit.variable, "font-sans antialiased min-h-screen bg-background text-foreground selection:bg-primary selection:text-white")}>
        <CartProvider>
          <main className="relative flex min-h-screen flex-col">
            {children}
          </main>
        </CartProvider>
      </body>
    </html>
  )
}
