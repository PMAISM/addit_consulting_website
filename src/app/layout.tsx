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
        <a
          href="https://wa.me/919392590385"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="whatsapp-fab"
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 2C7.373 2 2 7.373 2 14c0 2.126.558 4.118 1.532 5.845L2 26l6.345-1.512A11.94 11.94 0 0014 26c6.627 0 12-5.373 12-12S20.627 2 14 2z" fill="white"/>
            <path d="M19.707 16.593c-.277-.139-1.638-.807-1.892-.899-.254-.092-.439-.139-.623.139-.185.277-.715.899-.877 1.084-.161.185-.323.208-.6.069-.277-.139-1.17-.431-2.228-1.374-.823-.734-1.379-1.64-1.541-1.917-.161-.277-.017-.427.121-.565.124-.124.277-.323.416-.485.138-.161.184-.277.277-.462.092-.185.046-.347-.023-.485-.069-.139-.623-1.501-.854-2.055-.224-.539-.452-.466-.623-.475-.161-.008-.347-.01-.531-.01-.185 0-.485.069-.739.347-.254.277-.969.947-.969 2.309s.992 2.679 1.131 2.864c.138.185 1.952 2.98 4.731 4.18.661.286 1.177.456 1.579.584.663.211 1.267.181 1.744.11.532-.079 1.638-.669 1.869-1.315.231-.646.231-1.2.162-1.315-.069-.115-.254-.184-.531-.323z" fill="#25D366"/>
          </svg>
        </a>
      </body>
    </html>
  )
}
