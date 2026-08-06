'use client'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const pillars = [
  'Multi-stage Screening',
  'Domain-Aligned Talent',
  'Flexible Joining',
  'Enterprise Delivery Focus',
]

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0">
      <circle cx="7" cy="7" r="6" stroke="rgba(196,154,69,0.50)" strokeWidth="1" />
      <path
        d="M4.2 7.2l1.9 1.8 3.5-4"
        stroke="#C49A45"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="hero-landing"
      style={{
        backgroundImage: 'url(/hero-boardroom.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* ── Directional overlay: left dark → right reveals image ── */}
      <div
        className="hero-overlay"
        style={{
          background: `linear-gradient(
            to right,
            rgba(5,14,28,0.985) 0%,
            rgba(5,14,28,0.965) 18%,
            rgba(6,16,31,0.86) 38%,
            rgba(7,18,34,0.48) 58%,
            rgba(7,18,34,0.20) 70%,
            rgba(7,18,34,0.06) 88%,
            rgba(7,18,34,0.02) 100%
          )`,
        }}
      />

      {/* Top vignette — softens the ceiling join */}
      <div
        className="hero-top-vignette"
        style={{
          background: 'linear-gradient(to bottom, rgba(4,10,20,0.70) 0%, transparent 100%)',
        }}
      />

      {/* ── Main content ─────────────────────────────────────── */}
      <div className="hero-main">
        <div className="hero-shell">
          {/* Text block */}
          <div className="hero-copy">

            {/* Eyebrow */}
            <div className="hero-eyebrow">
              <div className="hero-eyebrow-line" />
              <span
                className="hero-eyebrow-text"
                style={{ letterSpacing: '0.26em', color: 'rgba(196,154,69,0.70)' }}
              >
                Talent Delivery &amp; Workforce Augmentation
              </span>
            </div>

            {/* Heading — classic editorial serif */}
            <h1
              className="hero-title font-serif"
              style={{
                fontSize: 'clamp(44px, 5vw, 76px)',
                fontWeight: 400,
                lineHeight: 1.02,
                letterSpacing: '0',
              }}
            >
              Right Talent.<br />
              Right Domain.<br />
              <span style={{ color: '#C49A45' }}>Right Time.</span>
            </h1>

            {/* Body */}
            <p
              className="hero-description"
              style={{
                fontSize: 'clamp(16px, 1.3vw, 18px)',
                lineHeight: 1.68,
                color: 'rgba(255,255,255,0.88)',
                maxWidth: '520px',
                fontWeight: 400,
                textShadow: '0 2px 20px rgba(0,0,0,0.55)',
              }}
            >
              We help enterprises accelerate delivery by providing pre-screened
              Project Managers, AI Project Managers, Technical PMs, Scrum Masters and Delivery Leaders
              who contribute from Day One.
            </p>

            {/* CTAs */}
            <div className="hero-actions">
              <a href="#contact" className="btn-hero-primary">
                Request Talent
                <ArrowRight size={15} />
              </a>
              <a
                href="https://wa.me/918074038232"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero-secondary"
              >
                WhatsApp Us
              </a>
            </div>

          </div>
        </div>
      </div>

      {/* ── Floating delivery card ─────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.95, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="hero-delivery-card"
        style={{
          bottom: '20%',
          right: 'clamp(2rem, 4.5vw, 4.5rem)',
          width: 'clamp(264px, 21vw, 318px)',
        }}
      >
        <div
          style={{
            background: 'rgba(6,13,26,0.90)',
            backdropFilter: 'blur(28px)',
            WebkitBackdropFilter: 'blur(28px)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderTop: '1px solid rgba(196,154,69,0.36)',
            borderRadius: '12px',
            padding: '24px 26px 22px',
            boxShadow:
              '0 32px 72px rgba(0,0,0,0.58), 0 8px 22px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.06)',
          }}
        >
          {/* Card header */}
          <div className="flex items-center justify-between mb-4">
            <span
              className="text-[9px] font-bold uppercase"
              style={{ letterSpacing: '0.22em', color: 'rgba(196,154,69,0.70)' }}
            >
              Enterprise Delivery Request
            </span>
            <div className="flex items-center gap-1.5">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: '#34d399',
                  boxShadow: '0 0 6px rgba(52,211,153,0.70)',
                }}
              />
              <span
                className="text-[9px] font-medium"
                style={{ color: 'rgba(255,255,255,0.30)' }}
              >
                Active
              </span>
            </div>
          </div>

          {/* Thin rule */}
          <div
            style={{
              height: '1px',
              background: 'rgba(255,255,255,0.06)',
              marginBottom: '16px',
            }}
          />

          {/* Rows */}
          <div className="space-y-3 mb-4">
            {[
              { k: 'Role',    v: 'Senior Program Manager' },
              { k: 'Domain',  v: 'BFSI & Insurance' },
              { k: 'Joining', v: 'Immediate Joining' },
            ].map((row) => (
              <div
                key={row.k}
                className="flex items-baseline justify-between gap-4"
              >
                <span
                  className="text-[10px] font-semibold uppercase flex-shrink-0"
                  style={{
                    letterSpacing: '0.10em',
                    color: 'rgba(255,255,255,0.26)',
                  }}
                >
                  {row.k}
                </span>
                <span
                  className="text-[12px] font-medium text-right"
                  style={{
                    color: 'rgba(255,255,255,0.82)',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {row.v}
                </span>
              </div>
            ))}
          </div>

          {/* Thin rule */}
          <div
            style={{
              height: '1px',
              background: 'rgba(255,255,255,0.06)',
              marginBottom: '14px',
            }}
          />

          {/* Status */}
          <div className="flex items-center gap-2.5">
            <Check />
            <span
              className="text-[11px] font-medium"
              style={{ color: 'rgba(255,255,255,0.44)' }}
            >
              Screening Completed
            </span>
          </div>
        </div>
      </motion.div>

      {/* ── Bottom pillars strip ───────────────────────────── */}
      <div
        className="hero-pillars"
        style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          background: 'rgba(5,12,24,0.78)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        <div className="hero-pillars-shell">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
          >
            {/* Desktop — horizontal with dividers */}
            <div className="hidden md:flex items-stretch">
              {pillars.map((p, i) => (
                <div
                  key={p}
                  className="flex items-center gap-2.5 flex-1 py-5 px-6"
                  style={
                    i > 0
                      ? { borderLeft: '1px solid rgba(255,255,255,0.08)' }
                      : undefined
                  }
                >
                  <Check />
                  <span
                    className="text-[11px] font-semibold uppercase whitespace-nowrap"
                    style={{
                      letterSpacing: '0.07em',
                      color: 'rgba(255,255,255,0.48)',
                    }}
                  >
                    {p}
                  </span>
                </div>
              ))}
            </div>

            {/* Mobile — 2×2 grid */}
            <div className="md:hidden grid grid-cols-2">
              {pillars.map((p, i) => (
                <div
                  key={p}
                  className="flex items-center gap-2 py-4 px-4"
                  style={{
                    borderLeft: i % 2 !== 0 ? '1px solid rgba(255,255,255,0.08)' : undefined,
                    borderTop: i > 1 ? '1px solid rgba(255,255,255,0.08)' : undefined,
                  }}
                >
                  <Check />
                  <span
                    className="text-[10px] font-semibold uppercase"
                    style={{
                      letterSpacing: '0.06em',
                      color: 'rgba(255,255,255,0.46)',
                    }}
                  >
                    {p}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

    </section>
  )
}
