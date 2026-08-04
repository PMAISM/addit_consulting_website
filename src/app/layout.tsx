import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ADDIT Solutions | Enterprise Talent Delivery Partner',
  description: 'ADDIT Solutions helps Fortune 500 enterprises accelerate delivery by providing pre-screened Project Managers, Technical PMs, Scrum Masters and Delivery Leaders.',
  keywords: 'enterprise talent delivery, project manager staffing, scrum master, program manager, workforce augmentation, delivery leader',
  openGraph: {
    title: 'ADDIT Solutions | Right Talent. Right Domain. Right Time.',
    description: 'Enterprise talent delivery for Project Managers, Scrum Masters, Technical PMs and Delivery Leaders.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ADDIT Solutions | Enterprise Talent Delivery',
    description: 'Pre-screened delivery professionals for enterprise teams.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Manrope:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-cream text-charcoal antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
