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
  return (
    <section id="industries" className="section-block section-block-white">
      <div className="page-container">
        <div className="section-intro">
          <div>
            <div className="section-label mb-6">Industries We Serve</div>
            <h2 className="section-heading font-serif">
              Domain fluency<br />
              in every sector<br />
              <em className="not-italic text-gold-gradient">we operate in.</em>
            </h2>
          </div>
          <p className="section-lead">
            We match professionals against your industry context and delivery model — ensuring contextual understanding from day one, not after a ramp-up quarter.
          </p>
        </div>

        <div className="industry-list">
          <div className="industry-grid">
            {industries.map((ind) => (
              <div
                key={ind.n}
                className="industry-item group"
              >
                <span className="block text-[10px] font-bold text-gold/70 tracking-[0.15em] mb-4">{ind.n}</span>
                <h3
                  className="font-serif text-[18px] font-medium text-charcoal mb-3 tracking-tight group-hover:text-gold transition-colors duration-200"
                  style={{ letterSpacing: '-0.01em' }}
                >
                  {ind.name}
                </h3>
                <p className="text-slate text-[12px] leading-relaxed font-light">{ind.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
