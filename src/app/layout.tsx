import type { Metadata } from 'next'
import { Cormorant_Garamond, Libre_Baskerville, Manrope } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-manrope',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-cormorant',
})

const libreBaskerville = Libre_Baskerville({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-libre-baskerville',
})

export const metadata: Metadata = {
  title: 'ADDIT Solutions | Enterprise Talent Delivery Partner',
  description: 'ADDIT Solutions helps Fortune 500 enterprises accelerate delivery by providing pre-screened Project Managers, Technical PMs, Scrum Masters and Delivery Leaders.',
  keywords: 'enterprise talent delivery, project manager staffing, scrum master, program manager, workforce augmentation, delivery leader',
  openGraph: {
    title: 'ADDIT Solutions | Right Talent. Right Domain. Right Time.',
    description: 'Enterprise talent delivery for Project Managers, Scrum Masters, Technical PMs and Delivery Leaders.',
    type: 'website',
    url: 'https://www.additsol.com',
    images: [{ url: 'https://www.additsol.com/hero-boardroom.png', width: 1200, height: 630, alt: 'ADDIT Solutions' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ADDIT Solutions | Enterprise Talent Delivery',
    description: 'Pre-screened delivery professionals for enterprise teams.',
    images: ['https://www.additsol.com/hero-boardroom.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${manrope.variable} ${cormorant.variable} ${libreBaskerville.variable} bg-cream text-charcoal antialiased overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  )
}
