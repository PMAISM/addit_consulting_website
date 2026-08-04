'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const roles = [
  {
    code: 'PM',
    title: 'Project Managers',
    body: 'End-to-end project ownership, stakeholder management, delivery governance and risk mitigation across complex enterprise programmes.',
    frameworks: 'PMP · PRINCE2 · Hybrid',
  },
  {
    code: 'TPM',
    title: 'Technical Project Managers',
    body: 'Leaders who bridge engineering, architecture and business to accelerate technical delivery without sacrificing quality or governance.',
    frameworks: 'Engineering · Platform · Product',
  },
  {
    code: 'SM',
    title: 'Scrum Masters',
    body: 'Agile practitioners who facilitate high-velocity sprints, remove impediments and instil a culture of continuous improvement.',
    frameworks: 'SAFe · Scrum · Kanban',
  },
  {
    code: 'PgM',
    title: 'Program Managers',
    body: 'Cross-functional leaders managing strategic portfolios, programme interdependencies and delivery alignment across multiple workstreams.',
    frameworks: 'Portfolio · Transformation',
  },
  {
    code: 'DM',
    title: 'Delivery Managers',
    body: 'Operational leaders driving predictable outcomes through SLA governance, client communication and team accountability.',
    frameworks: 'Client Delivery · SLA · Operations',
  },
  {
    code: 'DL',
    title: 'Delivery Leaders',
    body: 'Senior executives who shape delivery strategy, build PMO capabilities and lead enterprise-scale transformation programmes.',
    frameworks: 'PMO Head · VP Delivery · C-Suite',
  },
]

export default function TalentSolutions() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="talent" className="bg-white py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-8 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20"
        >
          <div>
            <div className="section-label mb-6">Our Talent Solutions</div>
            <h2
              className="font-serif font-light text-charcoal leading-[0.95] tracking-tight"
              style={{ fontSize: 'clamp(42px, 5vw, 64px)', letterSpacing: '-0.02em' }}
            >
              Delivery professionals<br />
              across every tier<br />
              <em className="not-italic text-gold-gradient">of your organisation.</em>
            </h2>
          </div>
          <p className="text-slate leading-relaxed max-w-sm text-[15px] font-light" style={{ lineHeight: 1.8 }}>
            Build balanced teams with the exact capability mix your programme demands — from execution through to strategic leadership.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map((role, i) => (
            <motion.article
              key={role.title}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group card-luxury luxury-shadow p-8 flex flex-col relative overflow-hidden"
            >
              {/* Gold top line on hover */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="flex items-start justify-between mb-6">
                <div
                  className="font-serif text-5xl font-light leading-none tracking-tight text-charcoal/8 group-hover:text-charcoal/15 transition-colors"
                >
                  {role.code}
                </div>
                <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight size={14} className="text-gold" />
                </div>
              </div>

              <div className="w-6 h-px bg-gold mb-5" />

              <h3 className="font-serif text-xl font-medium text-charcoal mb-3 tracking-tight">{role.title}</h3>
              <p className="text-slate text-[13px] leading-relaxed font-light flex-1 mb-6" style={{ lineHeight: 1.8 }}>{role.body}</p>

              <div className="flex flex-wrap gap-x-3 gap-y-1 pt-5 border-t border-border">
                {role.frameworks.split(' · ').map((f) => (
                  <span key={f} className="text-[10px] font-bold uppercase tracking-wider text-slate/70">{f}</span>
                ))}
              </div>

              <a
                href="#contact"
                className="mt-5 text-[11px] font-bold uppercase tracking-wider text-gold hover:text-gold-dark transition-colors flex items-center gap-1.5"
              >
                Request Profile <ArrowUpRight size={11} />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
