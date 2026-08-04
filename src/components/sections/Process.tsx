'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const steps = [
  { n: '01', title: 'Requirement Brief', body: 'We conduct a structured intake covering role, domain, seniority, team dynamics, joining urgency and cultural alignment needs.' },
  { n: '02', title: 'Candidate Screening', body: 'Multi-stage internal assessment: technical competency, behavioural evaluation, experience verification and domain knowledge validation.' },
  { n: '03', title: 'Domain Validation', body: 'Profiles are rigorously validated against your specific industry context. Only those with genuine domain alignment proceed to shortlist.' },
  { n: '04', title: 'Client Review', body: 'We present 3–5 curated profiles with detailed summaries. You evaluate. We coordinate and pre-brief candidates for your interviews.' },
  { n: '05', title: 'Offer & Onboarding', body: 'Full support through offer negotiation, acceptance, documentation, notice period management and smooth onboarding transition.' },
  { n: '06', title: 'Ongoing Partnership', body: 'Regular performance check-ins, issue resolution and ongoing support throughout the full engagement lifecycle.' },
]

export default function Process() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="process" className="bg-cream py-32 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-8 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20"
        >
          <div>
            <div className="section-label mb-6">Our Engagement Model</div>
            <h2
              className="font-serif font-light text-charcoal leading-[0.95] tracking-tight"
              style={{ fontSize: 'clamp(42px, 5vw, 64px)', letterSpacing: '-0.02em' }}
            >
              From requirement<br />
              to deployment<br />
              <em className="not-italic text-gold-gradient">in six precise steps.</em>
            </h2>
          </div>
          <p className="text-slate leading-relaxed max-w-sm text-[15px] font-light" style={{ lineHeight: 1.8 }}>
            A streamlined, transparent process designed to maximise hiring success with minimal internal effort from your team.
          </p>
        </motion.div>

        {/* Horizontal connecting line */}
        <div className="relative mb-0">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block absolute top-[22px] left-0 right-0 h-px bg-gradient-to-r from-gold/20 via-gold/60 to-gold/20 origin-left"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
                className="relative group"
              >
                {/* Step indicator */}
                <div className="relative z-10 mb-6">
                  <div className="w-11 h-11 rounded-full border border-gold/40 bg-cream group-hover:bg-gold group-hover:border-gold transition-all duration-300 flex items-center justify-center">
                    <span className="text-[11px] font-black text-gold group-hover:text-white transition-colors">{step.n}</span>
                  </div>
                </div>

                <h3 className="font-serif text-[16px] font-medium text-charcoal mb-3 tracking-tight group-hover:text-gold transition-colors">{step.title}</h3>
                <p className="text-slate text-[12px] leading-relaxed font-light" style={{ lineHeight: 1.75 }}>{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
