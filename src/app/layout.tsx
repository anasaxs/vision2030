import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Vision 2030 | Kingdom of Saudi Arabia',
  description:
    'Shaping the future of Saudi Arabia — a bold blueprint for a thriving economy, a vibrant society, and an ambitious nation.',
  keywords: [
    'Vision 2030',
    'Saudi Arabia',
    'transformation',
    'economy',
    'innovation',
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen text-foreground font-sans flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
