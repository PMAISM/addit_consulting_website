'use client'
import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    quote: 'ADDIT Solutions reduced our Programme Manager hiring from six weeks to under ten days. The profiles were domain-validated and contributing meaningfully within their first week. We have since made ADDIT our exclusive partner for all delivery leadership roles.',
    name: 'Priya Sharma',
    title: 'Head of PMO',
    company: 'Leading BFSI Enterprise',
    initial: 'P',
  },
  {
    quote: 'What distinguished ADDIT was the depth of domain alignment. Every Scrum Master they placed understood our e-commerce operating model from day one — no ramp-up quarter required. That combination of quality and speed is genuinely rare in this market.',
    name: 'Arjun Mehta',
    title: 'VP of Technology',
    company: 'Large Retail Group',
    initial: 'A',
  },
  {
    quote: 'We needed a Technical PM for a critical AI initiative on a two-week deadline. ADDIT delivered four exceptional shortlisted profiles within 48 hours. The professional we selected is still with us eighteen months later — a testament to the quality of their matching.',
    name: 'Divya Krishnan',
    title: 'Chief Technology Officer',
    company: 'Technology Scale-up, Bangalore',
    initial: 'D',
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [idx, setIdx] = useState(0)
  const t = testimonials[idx]

  return (
    <section className="bg-white py-32" ref={ref}>
      <div className="max-w-6xl mx-auto px-8 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20"
        >
          <div>
            <div className="section-label mb-6">Client Perspectives</div>
            <h2
              className="font-serif font-light text-charcoal leading-[0.95] tracking-tight"
              style={{ fontSize: 'clamp(42px, 5vw, 64px)', letterSpacing: '-0.02em' }}
            >
              What delivery leaders<br />
              <em className="not-italic text-gold-gradient">say about ADDIT.</em>
            </h2>
          </div>
          {/* Navigation */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIdx((idx - 1 + testimonials.length) % testimonials.length)}
              className="w-11 h-11 rounded-full border border-border hover:border-gold hover:text-gold text-slate transition-all duration-200 flex items-center justify-center group"
              aria-label="Previous"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => setIdx((idx + 1) % testimonials.length)}
              className="w-11 h-11 rounded-full border border-border hover:border-gold hover:text-gold text-slate transition-all duration-200 flex items-center justify-center group"
              aria-label="Next"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="grid lg:grid-cols-[80px_1fr] gap-8 lg:gap-16 items-start"
        >
          {/* Large decorative quotation mark */}
          <div
            className="font-serif text-gold/20 leading-none hidden lg:block"
            style={{ fontSize: '160px', lineHeight: 1, marginTop: '-24px' }}
          >
            &ldquo;
          </div>

          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
              >
                <p
                  className="font-serif font-light text-charcoal leading-relaxed mb-10"
                  style={{ fontSize: 'clamp(20px, 2.2vw, 26px)', lineHeight: 1.65, letterSpacing: '-0.01em' }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="flex items-center gap-4 pt-8 border-t border-border">
                  <div className="w-12 h-12 rounded-full bg-navy/10 border border-navy/15 flex items-center justify-center font-serif text-lg font-medium text-navy">
                    {t.initial}
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal text-[14px] tracking-tight">{t.name}</p>
                    <p className="text-slate text-[12px]">{t.title} · {t.company}</p>
                  </div>
                  <div className="ml-auto flex items-center gap-2">
                    {testimonials.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setIdx(i)}
                        className={`rounded-full transition-all duration-300 ${i === idx ? 'w-5 h-1.5 bg-gold' : 'w-1.5 h-1.5 bg-border hover:bg-gold/40'}`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
