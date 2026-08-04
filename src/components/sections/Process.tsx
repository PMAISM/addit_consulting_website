const steps = [
  { n: '01', title: 'Requirement Brief', body: 'We conduct a structured intake covering role, domain, seniority, team dynamics, joining urgency and cultural alignment needs.' },
  { n: '02', title: 'Candidate Screening', body: 'Multi-stage internal assessment: technical competency, behavioural evaluation, experience verification and domain knowledge validation.' },
  { n: '03', title: 'Domain Validation', body: 'Profiles are rigorously validated against your specific industry context. Only those with genuine domain alignment proceed to shortlist.' },
  { n: '04', title: 'Client Review', body: 'We present 3–5 curated profiles with detailed summaries. You evaluate. We coordinate and pre-brief candidates for your interviews.' },
  { n: '05', title: 'Offer & Onboarding', body: 'Full support through offer negotiation, acceptance, documentation, notice period management and smooth onboarding transition.' },
  { n: '06', title: 'Ongoing Partnership', body: 'Regular performance check-ins, issue resolution and ongoing support throughout the full engagement lifecycle.' },
]

export default function Process() {
  return (
    <section id="process" className="section-block section-block-cream">
      <div className="page-container">
        <div className="section-intro">
          <div>
            <div className="section-label mb-6">Our Engagement Model</div>
            <h2 className="section-heading font-serif">
              From requirement<br />
              to deployment<br />
              <em className="not-italic text-gold-gradient">in six precise steps.</em>
            </h2>
          </div>
          <p className="section-lead">
            A streamlined, transparent process designed to maximise hiring success with minimal internal effort from your team.
          </p>
        </div>

        {/* Horizontal connecting line */}
        <div className="process-wrap">
          <div className="process-line" />
          <div className="process-grid">
            {steps.map((step) => (
              <div
                key={step.n}
                className="relative group"
              >
                {/* Step indicator */}
                <div className="relative z-10 mb-6">
                  <div className="w-11 h-11 rounded-full border border-gold/40 bg-cream group-hover:bg-gold group-hover:border-gold transition-all duration-300 flex items-center justify-center">
                    <span className="text-[11px] font-black text-gold group-hover:text-white transition-colors">{step.n}</span>
                  </div>
                </div>

                <h3 className="font-serif text-[16px] font-medium text-charcoal mb-3 tracking-tight group-hover:text-gold transition-colors">{step.title}</h3>
                <p className="text-slate text-[12px] leading-relaxed font-light" style={{ lineHeight: 1.75 }}>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
