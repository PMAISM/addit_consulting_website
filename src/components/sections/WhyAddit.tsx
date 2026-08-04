'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const pillars = [
  {
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
    title: 'Rigorous Screening',
    body: 'Every candidate completes multi-stage technical evaluation, behavioural assessment and domain validation before a single profile reaches your desk. We eliminate the 90% so you only meet the best.',
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
      </svg>
    ),
    title: 'Domain Expertise',
    body: 'We match professionals against your specific industry context — not just years of experience. Candidates arrive with genuine working knowledge of your domain, methodology and delivery environment.',
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: 'Fast Deployment',
    body: 'From requirement brief to a curated shortlist in 48 hours. We reduce your time-to-hire by up to 40% — without cutting corners — so your delivery programme never stalls waiting for talent.',
  },
  {
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
      </svg>
    ),
    title: 'Long-term Partnership',
    body: 'We don\'t disappear after placement. Continuous check-ins, performance monitoring and support throughout the engagement ensure your investment in talent delivers its full potential.',
  },
]

export default function WhyAddit() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="bg-cream py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-8 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20"
        >
          <div>
            <div className="section-label mb-6">Why ADDIT Solutions</div>
            <h2
              className="font-serif font-light text-charcoal leading-[0.95] tracking-tight"
              style={{ fontSize: 'clamp(42px, 5vw, 64px)', letterSpacing: '-0.02em' }}
            >
              Built for enterprises<br />
              that demand<br />
              <em className="not-italic text-gold-gradient">delivery excellence.</em>
            </h2>
          </div>
          <p className="text-slate leading-relaxed max-w-sm text-[15px] font-light lg:text-right" style={{ lineHeight: 1.8 }}>
            We combine precision, domain expertise and speed to deliver talent that integrates quickly and performs from day one.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, i) => (
            <motion.article
              key={pillar.title}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="card-luxury luxury-shadow p-8 flex flex-col cursor-default"
            >
              <div className="w-12 h-12 rounded-lg bg-cream flex items-center justify-center mb-6 text-gold border border-border-warm">
                {pillar.icon}
              </div>
              <div className="w-8 h-px bg-gold mb-5" />
              <h3 className="font-serif text-xl font-medium text-charcoal mb-4 tracking-tight">{pillar.title}</h3>
              <p className="text-slate text-[13px] leading-relaxed font-light flex-1" style={{ lineHeight: 1.8 }}>{pillar.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
