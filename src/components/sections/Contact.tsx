'use client'
import { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

const GOOGLE_SHEET_URL = process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL ?? ''

const contacts = [
  { role: 'IT Head Sales', name: 'Hemalatha', phone: '+91 80740 38232', emails: ['hemalatha@additsol.com', 'contact@additsol.com'] },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const form = e.currentTarget
    const data = {
      fullName: (form.elements.namedItem('fullName') as HTMLInputElement).value,
      company: (form.elements.namedItem('company') as HTMLInputElement).value,
      workEmail: (form.elements.namedItem('workEmail') as HTMLInputElement).value,
      phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
      roleRequired: (form.elements.namedItem('roleRequired') as HTMLSelectElement).value,
      joiningTimeline: (form.elements.namedItem('joiningTimeline') as HTMLSelectElement).value,
      requirementDetails: (form.elements.namedItem('requirementDetails') as HTMLTextAreaElement).value,
    }
    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        body: JSON.stringify(data),
      })
      setSubmitted(true)
    } catch {
      setError('Something went wrong. Please try again or email us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="section-block section-block-white contact-section">
      <div className="page-container">
        <div className="contact-grid">
          {/* Left */}
          <div>
            <div className="section-label mb-6">Start a Requirement</div>
            <h2 className="contact-heading font-serif">
              Tell us what your<br />
              delivery team<br />
              <em className="not-italic text-gold-gradient">needs to succeed.</em>
            </h2>
            <p className="contact-lead">
              Share the role, experience range, domain and joining timeline. We respond with pre-screened profiles within 48 hours.
            </p>

            <div className="contact-details">
              {contacts.map((c) => (
                <div key={c.name} className="contact-detail">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-gold">{c.role}</span>
                    <span className="text-[11px] font-bold text-charcoal">— {c.name}</span>
                  </div>
                  <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="text-[14px] font-semibold text-charcoal hover:text-gold transition-colors tracking-tight">{c.phone}</a>
                  {c.emails.map((email) => (
                    <a key={email} href={`mailto:${email}`} className="text-[13px] text-slate hover:text-charcoal transition-colors">{email}</a>
                  ))}
                </div>
              ))}
              <div className="contact-detail contact-detail-location">
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-gold">Location</span>
                <span className="text-[14px] font-semibold text-charcoal">Hitech City, Hyderabad</span>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div>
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
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="label-luxury">Full Name *</label>
                    <input required name="fullName" type="text" placeholder="Your name" className="input-luxury" />
                  </div>
                  <div>
                    <label className="label-luxury">Company *</label>
                    <input required name="company" type="text" placeholder="Company name" className="input-luxury" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="label-luxury">Work Email *</label>
                    <input required name="workEmail" type="email" placeholder="name@company.com" className="input-luxury" />
                  </div>
                  <div>
                    <label className="label-luxury">Phone *</label>
                    <input required name="phone" type="tel" placeholder="+91 98765 43210" className="input-luxury" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="label-luxury">Role Required *</label>
                    <select required name="roleRequired" className="input-luxury">
                      <option value="">Select role</option>
                      <option>Project Manager</option>
                      <option>Technical Project Manager</option>
                      <option>Scrum Master</option>
                      <option>Program Manager</option>
                      <option>Delivery Manager</option>
                      <option>Delivery Leader</option>
                      <option>PMO Professional</option>
                      <option>AI Project Management</option>
                      <option>Project Coordinator</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="label-luxury">Joining Timeline *</label>
                    <select required name="joiningTimeline" className="input-luxury">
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
                    name="requirementDetails"
                    rows={5}
                    placeholder="Experience level, domain context, number of resources and any specific requirements..."
                    className="input-luxury resize-none"
                  />
                </div>
                {error && <p className="text-center text-[12px] text-red-500">{error}</p>}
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
          </div>
        </div>
      </div>
    </section>
  )
}
