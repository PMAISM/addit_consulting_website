'use client'
import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const faqs = [
  { q: 'How quickly can you deliver shortlisted profiles?', a: 'For most requirements, we present an initial shortlist of 3–5 pre-screened, domain-validated profiles within 48 hours of receiving a detailed brief. Senior leadership roles typically take 3–5 business days to shortlist with appropriate rigour.' },
  { q: 'What makes ADDIT different from a conventional staffing firm?', a: 'We operate as an Enterprise Delivery Partner, not a transactional staffing agency. Our focus is exclusively on delivery roles — Project Managers, Technical PMs, Scrum Masters, Program Managers and Delivery Leaders. This specialisation means we hold a deeper, more curated talent pool than any generalist firm, and our domain validation process ensures every placement contributes value from day one.' },
  { q: 'How does your candidate screening process work?', a: 'Every candidate completes multi-stage internal assessment: technical competency evaluation, behavioural interview, experience verification and domain knowledge validation. A first-round interview is conducted by our team before any profile reaches your hiring manager.' },
  { q: 'Do you support contract as well as permanent placements?', a: 'Yes. We support both contract/temporary and permanent placements, giving you complete flexibility to match your delivery model — whether you need a Scrum Master for a six-month sprint cycle or a permanent Delivery Director.' },
  { q: 'Which industries do you have the strongest placement track record in?', a: 'Our deepest expertise is in BFSI & Insurance, E-Commerce, AI & Technology programmes and Technical Program Management. We also serve Healthcare, Telecom, Manufacturing, Government and Retail with strong placement track records across each sector.' },
]

export default function FAQ() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="bg-cream py-32" ref={ref}>
      <div className="max-w-4xl mx-auto px-8 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="section-label mb-6">Frequently Asked</div>
          <h2
            className="font-serif font-light text-charcoal leading-[0.95] tracking-tight"
            style={{ fontSize: 'clamp(42px, 5vw, 64px)', letterSpacing: '-0.02em' }}
          >
            Questions we<br />
            <em className="not-italic text-gold-gradient">answer every day.</em>
          </h2>
        </motion.div>

        <div className="border-t border-border">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="border-b border-border"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-6 py-7 text-left group"
              >
                <span className={`font-serif text-[18px] font-medium tracking-tight transition-colors ${open === i ? 'text-gold' : 'text-charcoal group-hover:text-gold'}`}>
                  {faq.q}
                </span>
                <div className={`w-8 h-8 rounded-full border flex-shrink-0 flex items-center justify-center transition-all duration-300 ${open === i ? 'border-gold bg-gold' : 'border-border group-hover:border-gold'}`}>
                  <span className={`text-lg leading-none ${open === i ? 'text-white' : 'text-slate group-hover:text-gold'} transition-colors`}>
                    {open === i ? '−' : '+'}
                  </span>
                </div>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-7 text-slate text-[15px] leading-relaxed font-light max-w-2xl" style={{ lineHeight: 1.8 }}>{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
