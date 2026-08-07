'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Solutions', href: '#talent' },
  { label: 'Industries', href: '#industries' },
  { label: 'Our Process', href: '#process' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 bg-[#F7F5F0] border-b border-[#E6E1D8] shadow-[0_2px_12px_rgba(13,32,61,0.07)]"
    >
      <div className="page-container header-shell">

        {/* Logo */}
        <a href="#" className="header-logo">
          <Image
            src="/logo.png"
            alt="ADDIT Solutions"
            height={134}
            width={160}
            className="h-[60px] w-auto object-contain lg:h-[80px] [mix-blend-mode:multiply]"
            priority
          />
        </a>

        {/* Desktop nav */}
        <nav className="header-nav">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] font-medium tracking-tight text-charcoal/80 hover:text-charcoal transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="header-actions">
          <a
            href="#contact"
            className="text-[13px] font-medium tracking-tight text-charcoal/80 hover:text-charcoal transition-colors duration-300"
          >
            Contact
          </a>
          <a href="#contact" className="btn-gold-nav">
            Request Talent
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="header-mobile-toggle text-charcoal"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-cream border-t border-border overflow-hidden"
          >
            <div className="page-container py-8 flex flex-col gap-5">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="nav-link text-base py-1"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn-gold-nav mt-2 justify-center"
              >
                Request Talent
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
