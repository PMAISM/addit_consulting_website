'use client'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-main">
          {/* Brand */}
          <div className="footer-brand">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-gold rounded flex items-center justify-center">
                <span className="text-[10px] font-black text-white">AD</span>
              </div>
              <div>
                <span className="font-serif text-[17px] font-medium text-white tracking-tight block leading-tight">ADDIT Solutions</span>
                <span className="text-[9px] uppercase tracking-[0.15em] text-white/40 font-medium">Enterprise Delivery Partner</span>
              </div>
            </div>
            <p className="footer-copy">
              We don&apos;t just fill positions — we build delivery capacity that drives measurable results for enterprise organisations.
            </p>
            <div className="w-8 h-px bg-gold/40" />
            <p className="footer-location">Hitech City, Hyderabad, India</p>
          </div>

          {/* Solutions */}
          <div className="footer-col">
            <p className="footer-title">Solutions</p>
            {['Project Managers', 'Technical PMs', 'Scrum Masters', 'Program Managers', 'Delivery Leaders'].map((s) => (
              <a key={s} href="#talent" className="footer-link">{s}</a>
            ))}
          </div>

          {/* Company */}
          <div className="footer-col">
            <p className="footer-title">Company</p>
            {[['About', '#about'], ['Industries', '#industries'], ['Our Process', '#process'], ['Contact', '#contact']].map(([l, h]) => (
              <a key={l} href={h} className="footer-link">{l}</a>
            ))}
          </div>

          {/* Contact */}
          <div className="footer-col">
            <p className="footer-title">Contact</p>
            <a href="tel:+919985541227" className="footer-link">+91 99855 41227</a>
            <a href="tel:+919392474714" className="footer-link">+91 93924 74714</a>
            <a href="tel:+919392590385" className="footer-link">+91 93925 90385</a>
            <a href="mailto:raghavh@additsol.com" className="footer-link break-all">raghavh@additsol.com</a>
            <a href="mailto:hemalatha@additsol.com" className="footer-link break-all">hemalatha@additsol.com</a>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} ADDIT Solutions Pvt. Ltd. All rights reserved.</p>
          <p className="footer-tagline">Right Talent · Right Domain · Right Time.</p>
        </div>
      </div>
    </footer>
  )
}
