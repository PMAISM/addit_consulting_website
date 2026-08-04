'use client'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const processSteps = [
  { n: '01', label: 'Requirement Brief' },
  { n: '02', label: 'Candidate Screening' },
  { n: '03', label: 'Profile Shortlist' },
  { n: '04', label: 'Client Interview' },
  { n: '05', label: 'Deployment' },
]

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 48 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-[620px] lg:h-[680px] rounded-2xl overflow-hidden"
    >
      {/* Premium warm background — soft bokeh office light */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 15% 20%, rgba(255,252,246,0.95) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 75%, rgba(208,190,162,0.7) 0%, transparent 50%),
            radial-gradient(ellipse at 60% 5%, rgba(240,230,212,0.85) 0%, transparent 42%),
            radial-gradient(ellipse at 5% 90%, rgba(224,210,185,0.6) 0%, transparent 40%),
            linear-gradient(145deg, #EFE6D6 0%, #E4D5BE 45%, #CBBFA8 100%)
          `,
        }}
      />

      {/* Subtle architectural grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(16,35,63,0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(16,35,63,0.8) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Warm light beam — top right */}
      <div
        className="absolute top-0 right-0 w-64 h-full opacity-30"
        style={{
          background: 'linear-gradient(to bottom left, rgba(255,248,235,0.9) 0%, transparent 60%)',
        }}
      />

      {/* Gold accent line — left edge */}
      <div className="absolute left-0 top-16 bottom-16 w-px bg-gold opacity-30" />

      {/* Process panel — frosted glass */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="absolute bottom-8 left-8 right-8 bg-white/88 backdrop-blur-md rounded-xl p-8 border border-white/70"
        style={{ boxShadow: '0 8px 48px rgba(16,35,63,0.12)' }}
      >
        <div className="flex items-center gap-3 mb-6">
          <span className="gold-line" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate">Delivery Engagement Model</span>
        </div>

        <div className="space-y-0">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 + i * 0.1 }}
              className="flex items-center gap-4 group"
            >
              <div className="flex flex-col items-center">
                <div className="w-6 h-6 rounded-full border border-gold/40 flex items-center justify-center bg-white group-hover:bg-gold/8 transition-colors">
                  <span className="text-[9px] font-black text-gold">{step.n}</span>
                </div>
                {i < processSteps.length - 1 && (
                  <div className="w-px h-6 bg-gold/20 my-0.5" />
                )}
              </div>
              <span className="text-[13px] font-medium text-charcoal py-2 group-hover:text-gold transition-colors">
                {step.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Tag — top right */}
      <div className="absolute top-6 right-6 bg-navy/90 backdrop-blur-sm rounded-lg px-4 py-2.5">
        <span className="text-[10px] font-bold uppercase tracking-widest text-gold">Enterprise Partner</span>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section id="hero" className="relative bg-cream overflow-hidden">
      {/* Very subtle warm noise texture */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Centered container — block layout, no flex on section */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-12 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center min-h-screen py-32 lg:py-24">

          {/* LEFT */}
          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="section-label mb-8"
            >
              Talent Delivery & Workforce Augmentation
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif font-light text-charcoal leading-[1.0] mb-7"
              style={{ fontSize: 'clamp(42px, 4.5vw, 68px)', letterSpacing: '-0.02em' }}
            >
              Right Talent.
              <br />
              <em className="not-italic text-gold-gradient">Right Domain.</em>
              <br />
              Right Time.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="w-10 h-px bg-gold mb-7"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38 }}
              className="text-slate font-light mb-10 max-w-lg"
              style={{ fontSize: '16px', lineHeight: 1.8 }}
            >
              We help enterprise organisations accelerate delivery by providing pre-screened Project Managers, Technical PMs, Scrum Masters and Delivery Leaders who contribute from Day One.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.48 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <a href="#contact" className="btn-primary">
                Request Talent
                <ArrowRight size={14} />
              </a>
              <a href="#contact" className="btn-secondary">
                Schedule Consultation
              </a>
            </motion.div>

            {/* Stats strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.62 }}
              className="flex items-center gap-0 pt-8 border-t border-border"
            >
              {[
                { value: '48h', label: 'First shortlist' },
                { value: '500+', label: 'Enterprise engagements' },
                { value: '95%', label: 'Interview success' },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className={`flex-1 ${i > 0 ? 'pl-6 border-l border-border' : ''} ${i < 2 ? 'pr-6' : ''}`}
                >
                  <p className="font-serif font-light text-charcoal mb-1" style={{ fontSize: '28px', letterSpacing: '-0.02em' }}>{stat.value}</p>
                  <p className="text-[10px] uppercase tracking-[0.15em] text-slate font-semibold">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT */}
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
