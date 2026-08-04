const pillars = [
  {
    icon: (
      <svg width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
    title: 'Rigorous Screening',
    body: 'Every candidate completes multi-stage technical evaluation, behavioural assessment and domain validation before a single profile reaches your desk. We eliminate the 90% so you only meet the best.',
  },
  {
    icon: (
      <svg width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
      </svg>
    ),
    title: 'Domain Expertise',
    body: 'We match professionals against your specific industry context — not just years of experience. Candidates arrive with genuine working knowledge of your domain, methodology and delivery environment.',
  },
  {
    icon: (
      <svg width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: 'Fast Deployment',
    body: 'From requirement brief to a curated shortlist in 48 hours. We reduce your time-to-hire by up to 40% — without cutting corners — so your delivery programme never stalls waiting for talent.',
  },
  {
    icon: (
      <svg width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
      </svg>
    ),
    title: 'Long-term Partnership',
    body: 'We don\'t disappear after placement. Continuous check-ins, performance monitoring and support throughout the engagement ensure your investment in talent delivers its full potential.',
  },
]

export default function WhyAddit() {
  return (
    <section id="about" className="section-block section-block-cream">
      <div className="page-container">
        <div className="section-intro">
          <div>
            <div className="section-label mb-6">Why ADDIT Solutions</div>
            <h2
              className="section-heading font-serif"
            >
              Built for enterprises<br />
              that demand<br />
              <em className="not-italic text-gold-gradient">delivery excellence.</em>
            </h2>
          </div>
          <p className="section-lead section-lead-right">
            We combine precision, domain expertise and speed to deliver talent that integrates quickly and performs from day one.
          </p>
        </div>

        <div className="why-grid">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="feature-card card-luxury luxury-shadow"
            >
              <div className="feature-icon">
                {pillar.icon}
              </div>
              <div className="feature-rule" />
              <h3 className="feature-title font-serif">{pillar.title}</h3>
              <p className="feature-body">{pillar.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
