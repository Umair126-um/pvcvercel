import type { Metadata } from 'next'
import './globals.css'
import SmoothScroll from '@/components/ui/SmoothScroll'
import Navbar from '@/components/ui/Navbar'

export const metadata: Metadata = {
  title: 'Park View City — Live Above the Ordinary',
  description: 'Pakistan\'s premier luxury residential community in Lahore and Islamabad. Experience world-class amenities, architectural excellence, and an elevated way of life.',
  keywords: 'Park View City, luxury housing, Lahore, Islamabad, Vision Group, real estate Pakistan',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
        </SmoothScroll>
      </body>
    </html>
  )
}
