'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  { q: 'How quickly can you deliver shortlisted profiles?', a: 'For most requirements, we present an initial shortlist of 3–5 pre-screened, domain-validated profiles within 48 hours of receiving a detailed brief. Senior leadership roles typically take 3–5 business days to shortlist with appropriate rigour.' },
  { q: 'What makes ADDIT different from a conventional staffing firm?', a: 'We operate as an Enterprise Delivery Partner, not a transactional staffing agency. Our focus is exclusively on delivery roles — Project Managers, Technical PMs, Scrum Masters, Program Managers and Delivery Leaders. This specialisation means we hold a deeper, more curated talent pool than any generalist firm, and our domain validation process ensures every placement contributes value from day one.' },
  { q: 'How does your candidate screening process work?', a: 'Every candidate completes multi-stage internal assessment: technical competency evaluation, behavioural interview, experience verification and domain knowledge validation. A first-round interview is conducted by our team before any profile reaches your hiring manager.' },
  { q: 'Do you support contract as well as permanent placements?', a: 'Yes. We support both contract/temporary and permanent placements, giving you complete flexibility to match your delivery model — whether you need a Scrum Master for a six-month sprint cycle or a permanent Delivery Director.' },
  { q: 'Which industries do you have the strongest placement track record in?', a: 'Our deepest expertise is in BFSI & Insurance, E-Commerce, AI & Technology programmes and Technical Program Management. We also serve Healthcare, Telecom, Manufacturing, Government and Retail with strong placement track records across each sector.' },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="section-block section-block-cream faq-section">
      <div className="page-container faq-container">
        <div className="faq-intro">
          <div className="section-label mb-6">Frequently Asked</div>
          <h2 className="section-heading font-serif">
            Questions we<br />
            <em className="not-italic text-gold-gradient">answer every day.</em>
          </h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`faq-item ${open === i ? 'faq-item-open' : ''}`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="faq-question group"
              >
                <span className={`faq-question-text font-serif ${open === i ? 'text-gold' : 'text-charcoal group-hover:text-gold'}`}>
                  {faq.q}
                </span>
                <div className={`faq-plus ${open === i ? 'faq-plus-open' : ''}`}>
                  <span>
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
                    <p className="faq-answer">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
