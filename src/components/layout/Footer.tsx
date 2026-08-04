'use client'

export default function Footer() {
  return (
    <footer className="bg-navy">
      <div className="max-w-7xl mx-auto px-8 md:px-12 lg:px-16">
        <div className="grid md:grid-cols-[2fr_1fr_1fr_1fr] gap-12 lg:gap-16 py-20 border-b border-white/[0.07]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-gold rounded flex items-center justify-center">
                <span className="text-[10px] font-black text-white">AD</span>
              </div>
              <div>
                <span className="font-serif text-[17px] font-medium text-white tracking-tight block leading-tight">ADDIT Solutions</span>
                <span className="text-[9px] uppercase tracking-[0.15em] text-white/40 font-medium">Enterprise Delivery Partner</span>
              </div>
            </div>
            <p className="text-white/50 text-[13px] leading-relaxed font-light max-w-xs mb-6" style={{ lineHeight: 1.8 }}>
              We don&apos;t just fill positions — we build delivery capacity that drives measurable results for enterprise organisations.
            </p>
            <div className="w-8 h-px bg-gold/40" />
            <p className="text-white/30 text-[11px] mt-3">Hitech City, Hyderabad, India</p>
          </div>

          {/* Solutions */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/30 mb-6">Solutions</p>
            {['Project Managers', 'Technical PMs', 'Scrum Masters', 'Program Managers', 'Delivery Leaders'].map((s) => (
              <a key={s} href="#talent" className="block text-[13px] text-white/50 hover:text-white/80 transition-colors mb-3 font-light">{s}</a>
            ))}
          </div>

          {/* Company */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/30 mb-6">Company</p>
            {[['About', '#about'], ['Industries', '#industries'], ['Our Process', '#process'], ['Contact', '#contact']].map(([l, h]) => (
              <a key={l} href={h} className="block text-[13px] text-white/50 hover:text-white/80 transition-colors mb-3 font-light">{l}</a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/30 mb-6">Contact</p>
            <a href="tel:+919985541227" className="block text-[13px] text-white/50 hover:text-white/80 transition-colors mb-3">+91 99855 41227</a>
            <a href="tel:+919392474714" className="block text-[13px] text-white/50 hover:text-white/80 transition-colors mb-3">+91 93924 74714</a>
            <a href="mailto:raghavh@additsol.com" className="block text-[13px] text-white/50 hover:text-white/80 transition-colors mb-3 break-all">raghavh@additsol.com</a>
            <a href="mailto:hemalatha@additsol.com" className="block text-[13px] text-white/50 hover:text-white/80 transition-colors break-all">hemalatha@additsol.com</a>
          </div>
        </div>

        {/* Bottom */}
        <div className="py-7 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-white/25 font-light">© {new Date().getFullYear()} ADDIT Solutions Pvt. Ltd. All rights reserved.</p>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold/40">Right Talent · Right Domain · Right Time.</p>
        </div>
      </div>
    </footer>
  )
}
