'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Solutions', href: '#talent' },
  { label: 'Industries', href: '#industries' },
  { label: 'Our Process', href: '#process' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 72)
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream/98 backdrop-blur-md border-b border-border luxury-shadow'
          : 'bg-[#071222]/45 backdrop-blur-[2px] border-b border-white/[0.04]'
      }`}
    >
      <div className={`page-container header-shell ${scrolled ? 'header-shell-scrolled' : ''}`}>

        {/* Logo */}
        <a href="#" className="header-logo">
          <div
            className={`w-8 h-8 rounded flex items-center justify-center transition-all duration-500 ${
              scrolled ? 'bg-navy' : 'bg-gold'
            }`}
          >
            <span className="text-[10px] font-black text-white tracking-tight">AD</span>
          </div>
          <div>
            <span
              className={`font-serif text-[17px] font-semibold tracking-tight block leading-tight transition-colors duration-500 ${
                scrolled ? 'text-charcoal' : 'text-white'
              }`}
            >
              ADDIT Solutions
            </span>
            <span
              className={`text-[9px] uppercase tracking-[0.15em] font-medium transition-colors duration-500 ${
                scrolled ? 'text-slate' : 'text-white/50'
              }`}
            >
              Enterprise Delivery Partner
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="header-nav">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-[13px] font-medium tracking-tight transition-colors duration-300 ${
                scrolled
                  ? 'text-charcoal/80 hover:text-charcoal'
                  : 'text-white/72 hover:text-white'
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="header-actions">
          <a
            href="#contact"
            className={`text-[13px] font-medium tracking-tight transition-colors duration-300 ${
              scrolled
                ? 'text-charcoal/80 hover:text-charcoal'
                : 'text-white/72 hover:text-white'
            }`}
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
          className={`header-mobile-toggle ${
            scrolled ? 'text-charcoal' : 'text-white'
          }`}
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
