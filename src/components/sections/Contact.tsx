'use client'
import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

const contacts = [
  { role: 'IT Head Sales', name: 'Raghu', phone: '+91 99855 41227', email: 'raghavh@additsol.com' },
  { role: 'Project Associate', name: 'Hema', phone: '+91 93924 74714', email: 'hemalatha@additsol.com' },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1400))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-white py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-8 md:px-12 lg:px-16">
        <div className="grid lg:grid-cols-[480px_1fr] gap-16 xl:gap-28">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label mb-6">Start a Requirement</div>
            <h2
              className="font-serif font-light text-charcoal leading-[0.95] tracking-tight mb-8"
              style={{ fontSize: 'clamp(38px, 4vw, 56px)', letterSpacing: '-0.02em' }}
            >
              Tell us what your<br />
              delivery team<br />
              <em className="not-italic text-gold-gradient">needs to succeed.</em>
            </h2>
            <p className="text-slate text-[15px] leading-relaxed font-light mb-12" style={{ lineHeight: 1.8 }}>
              Share the role, experience range, domain and joining timeline. We respond with pre-screened profiles within 48 hours.
            </p>

            <div className="space-y-6">
              {contacts.map((c) => (
                <div key={c.name} className="flex flex-col gap-2 pb-6 border-b border-border last:border-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-gold">{c.role}</span>
                    <span className="text-[11px] font-bold text-charcoal">— {c.name}</span>
                  </div>
                  <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="text-[14px] font-semibold text-charcoal hover:text-gold transition-colors tracking-tight">{c.phone}</a>
                  <a href={`mailto:${c.email}`} className="text-[13px] text-slate hover:text-charcoal transition-colors">{c.email}</a>
                </div>
              ))}
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-gold">Location</span>
                <span className="text-[14px] font-semibold text-charcoal">Hitech City, Hyderabad</span>
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.12 }}
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div className="w-16 h-16 rounded-full bg-cream border border-gold/30 flex items-center justify-center mb-6">
                  <CheckCircle2 size={28} className="text-gold" />
                </div>
                <h3 className="font-serif text-3xl font-light text-charcoal mb-4 tracking-tight">Requirement Received</h3>
                <p className="text-slate text-[15px] leading-relaxed max-w-sm font-light" style={{ lineHeight: 1.8 }}>
                  Thank you. Our team will review your requirement and respond with pre-screened profiles within 48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="label-luxury">Full Name *</label>
                    <input required type="text" placeholder="Your name" className="input-luxury" />
                  </div>
                  <div>
                    <label className="label-luxury">Company *</label>
                    <input required type="text" placeholder="Company name" className="input-luxury" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="label-luxury">Work Email *</label>
                    <input required type="email" placeholder="name@company.com" className="input-luxury" />
                  </div>
                  <div>
                    <label className="label-luxury">Phone *</label>
                    <input required type="tel" placeholder="+91 98765 43210" className="input-luxury" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="label-luxury">Role Required *</label>
                    <select required className="input-luxury">
                      <option value="">Select role</option>
                      <option>Project Manager</option>
                      <option>Technical Project Manager</option>
                      <option>Scrum Master</option>
                      <option>Program Manager</option>
                      <option>Delivery Manager</option>
                      <option>Delivery Leader</option>
                      <option>PMO Professional</option>
                    </select>
                  </div>
                  <div>
                    <label className="label-luxury">Joining Timeline *</label>
                    <select required className="input-luxury">
                      <option value="">Select timeline</option>
                      <option>Immediate</option>
                      <option>Under 15 Days</option>
                      <option>30+ Days</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="label-luxury">Requirement Details</label>
                  <textarea
                    rows={5}
                    placeholder="Experience level, domain context, number of resources and any specific requirements..."
                    className="input-luxury resize-none"
                  />
                </div>
                <button type="submit" disabled={loading} className="btn-gold disabled:opacity-60">
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>Submit Requirement <ArrowRight size={14} /></>
                  )}
                </button>
                <p className="text-center text-[11px] text-slate/60 font-light">
                  We typically respond within 2 business hours during working days.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
