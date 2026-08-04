'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const industries = [
  { n: '01', name: 'BFSI & Insurance', sub: 'Banking, financial services, risk and regulatory compliance' },
  { n: '02', name: 'Technology & SaaS', sub: 'Platform engineering, product delivery and software at scale' },
  { n: '03', name: 'E-Commerce & Retail', sub: 'Omnichannel, marketplace and digital commerce programmes' },
  { n: '04', name: 'Healthcare & Pharma', sub: 'Clinical systems, health-tech and compliance-driven delivery' },
  { n: '05', name: 'Telecom', sub: 'OSS/BSS modernisation, 5G programmes and infrastructure' },
  { n: '06', name: 'Manufacturing', sub: 'ERP transformation, supply chain and Industry 4.0 delivery' },
  { n: '07', name: 'Government & PSU', sub: 'Digital India initiatives and large-scale public sector programmes' },
  { n: '08', name: 'AI & Emerging Tech', sub: 'Intelligent agents, automation and next-generation platforms' },
]

export default function Industries() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="industries" className="bg-white py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-8 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20"
        >
          <div>
            <div className="section-label mb-6">Industries We Serve</div>
            <h2
              className="font-serif font-light text-charcoal leading-[0.95] tracking-tight"
              style={{ fontSize: 'clamp(42px, 5vw, 64px)', letterSpacing: '-0.02em' }}
            >
              Domain fluency<br />
              in every sector<br />
              <em className="not-italic text-gold-gradient">we operate in.</em>
            </h2>
          </div>
          <p className="text-slate leading-relaxed max-w-sm text-[15px] font-light" style={{ lineHeight: 1.8 }}>
            We match professionals against your industry context and delivery model — ensuring contextual understanding from day one, not after a ramp-up quarter.
          </p>
        </motion.div>

        <div className="border-t border-border">
          <div className="grid md:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind, i) => (
              <motion.div
                key={ind.n}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className={`group p-8 border-b border-r border-border hover:bg-cream transition-colors duration-200 cursor-default
                  ${i % 4 === 3 ? 'border-r-0' : ''}
                  ${i >= industries.length - 4 ? 'lg:border-b-0' : ''}
                  ${i >= industries.length - 2 ? 'md:border-b-0' : ''}
                `}
              >
                <span className="block text-[10px] font-bold text-gold/70 tracking-[0.15em] mb-4">{ind.n}</span>
                <h3
                  className="font-serif text-[18px] font-medium text-charcoal mb-3 tracking-tight group-hover:text-gold transition-colors duration-200"
                  style={{ letterSpacing: '-0.01em' }}
                >
                  {ind.name}
                </h3>
                <p className="text-slate text-[12px] leading-relaxed font-light">{ind.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
