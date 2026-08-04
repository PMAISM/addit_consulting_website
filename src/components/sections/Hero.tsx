'use client'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const stats = [
  { value: '48h', label: 'First shortlist' },
  { value: '500+', label: 'Enterprise engagements' },
  { value: '95%', label: 'Interview success' },
]

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 65% 50% at 88% 12%, rgba(196,154,69,0.10) 0%, transparent 65%),
          radial-gradient(ellipse 55% 70% at 5% 92%, rgba(4,10,22,0.55) 0%, transparent 55%),
          linear-gradient(158deg, #0F2444 0%, #091828 55%, #040d1a 100%)
        `,
      }}
    >
      {/* Fine architectural grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Warm ambient — upper right */}
      <div
        className="absolute top-0 right-0 w-1/2 h-2/3 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 100% 0%, rgba(196,154,69,0.08) 0%, transparent 62%)',
        }}
      />

      {/* Subtle film grain */}
      <div
        className="absolute inset-0 opacity-[0.018] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-12 lg:px-16 py-40">
        <div className="max-w-[700px]">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-9"
          >
            <div className="w-8 h-px bg-gold flex-shrink-0" />
            <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-gold/72">
              Talent Delivery &amp; Workforce Augmentation
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif font-light text-white leading-[1.0] mb-8"
            style={{ fontSize: 'clamp(52px, 6vw, 88px)', letterSpacing: '-0.025em' }}
          >
            Right Talent.
            <br />
            Right Domain.
            <br />
            <em className="not-italic" style={{ color: '#C49A45' }}>Right Time.</em>
          </motion.h1>

          {/* Gold rule */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="w-12 h-px bg-gold mb-8 origin-left"
          />

          {/* Body */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="font-light mb-10 max-w-[540px]"
            style={{
              fontSize: '17px',
              lineHeight: 1.75,
              color: 'rgba(255,255,255,0.56)',
            }}
          >
            We help enterprises accelerate delivery by providing pre-screened
            Project Managers, Technical PMs, Scrum Masters and Delivery Leaders
            who contribute from Day One.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="flex flex-wrap gap-4 mb-16"
          >
            <a href="#contact" className="btn-hero-primary">
              Request Talent
              <ArrowRight size={15} />
            </a>
            <a href="#contact" className="btn-hero-secondary">
              Schedule Consultation
            </a>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.62 }}
            className="flex items-start pt-8"
            style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
          >
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex-1 ${i > 0 ? 'pl-6' : ''} ${i < stats.length - 1 ? 'pr-6' : ''}`}
                style={i > 0 ? { borderLeft: '1px solid rgba(255,255,255,0.08)' } : {}}
              >
                <p
                  className="font-serif font-light text-white mb-1.5"
                  style={{ fontSize: '30px', letterSpacing: '-0.02em' }}
                >
                  {stat.value}
                </p>
                <p
                  className="text-[10px] font-bold uppercase"
                  style={{ letterSpacing: '0.15em', color: 'rgba(255,255,255,0.35)' }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
