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
    const handler = () => setScrolled(window.scrollY > 48)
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
          ? 'bg-white/95 backdrop-blur-md border-b border-border py-4 luxury-shadow'
          : 'bg-transparent py-7'
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 md:px-12 lg:px-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-8 h-8 bg-navy rounded flex items-center justify-center">
            <span className="text-[10px] font-black text-white tracking-tight">AD</span>
          </div>
          <div>
            <span className="font-serif text-[17px] font-semibold text-charcoal tracking-tight block leading-tight">ADDIT Solutions</span>
            <span className="text-[9px] uppercase tracking-[0.15em] text-slate font-medium">Enterprise Delivery Partner</span>
          </div>
        </a>

        {/* Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a href="#contact" className="nav-link">Contact</a>
          <a href="#contact" className="btn-primary text-xs py-2.5 px-6">
            Request Talent
          </a>
        </div>

        {/* Mobile */}
        <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-charcoal">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-border"
          >
            <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col gap-5">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="nav-link text-base py-1">
                  {l.label}
                </a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-2 justify-center">
                Request Talent
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
