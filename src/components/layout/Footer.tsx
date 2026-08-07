'use client'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-main">
          {/* Brand — logo.png has white bg; replace with transparent variant when available */}
          <div className="footer-brand">
            <div className="mb-6 inline-block rounded bg-white/10 p-1">
              <Image
                src="/logo.png"
                alt="ADDIT Solutions"
                height={44}
                width={Math.round(44 * (1280 / 1070))}
                style={{ height: 44, width: 'auto' }}
                className="object-contain"
              />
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
            <a href="tel:+918074038232" className="footer-link">+91 80740 38232</a>
            <a href="mailto:hemalatha@additsol.com" className="footer-link break-all">hemalatha@additsol.com</a>
            <a href="mailto:contact@additsol.com" className="footer-link break-all">contact@additsol.com</a>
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
