'use client'
import { useEffect, useState } from 'react'

const metrics = [
  { value: 48, suffix: 'h', label: 'First shortlist delivered', sub: 'From requirement brief to curated profiles' },
  { value: 95, suffix: '%', label: 'Interview-to-offer rate', sub: 'Across all engagements and experience levels' },
  { value: 500, suffix: '+', label: 'Enterprise engagements', sub: 'Across India\'s leading delivery organisations' },
  { value: 10, suffix: '+', label: 'Industry domains served', sub: 'BFSI, Technology, Healthcare, Retail and more' },
]

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const start = Date.now()
    const duration = 2200
    const run = () => {
      const elapsed = Date.now() - start
      const p = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - p, 4)
      setCount(Math.round(target * eased))
      if (p < 1) requestAnimationFrame(run)
    }
    requestAnimationFrame(run)
  }, [target])
  return <>{count}{suffix}</>
}

export default function Metrics() {
  return (
    <section className="metrics-section">
      <div className="page-container">
        <div className="metrics-intro">
          <div className="metrics-label">
            <div className="metrics-label-line" />
            <span>Performance Metrics</span>
            <div className="metrics-label-line" />
          </div>
          <h2 className="metrics-heading font-serif">
            Measured by the outcomes<br />
            <em className="not-italic" style={{ color: '#D4B97A' }}>we deliver for you.</em>
          </h2>
        </div>

        <div className="metrics-grid">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="metrics-card"
            >
              <div className="metrics-value font-serif">
                <CountUp target={m.value} suffix={m.suffix} />
              </div>
              <div className="metrics-rule" />
              <p className="metrics-card-label">{m.label}</p>
              <p className="metrics-card-sub">{m.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
