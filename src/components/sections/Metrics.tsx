'use client'
import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const metrics = [
  { value: 48, suffix: 'h', label: 'First shortlist delivered', sub: 'From requirement brief to curated profiles' },
  { value: 95, suffix: '%', label: 'Interview-to-offer rate', sub: 'Across all engagements and experience levels' },
  { value: 500, suffix: '+', label: 'Enterprise engagements', sub: 'Across India\'s leading delivery organisations' },
  { value: 10, suffix: '+', label: 'Industry domains served', sub: 'BFSI, Technology, Healthcare, Retail and more' },
]

function CountUp({ target, suffix, inView }: { target: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!inView) return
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
  }, [inView, target])
  return <>{count}{suffix}</>
}

export default function Metrics() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="bg-navy py-24" ref={ref}>
      <div className="max-w-7xl mx-auto px-8 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold/60" />
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold/80">Performance Metrics</span>
            <div className="h-px w-8 bg-gold/60" />
          </div>
          <h2
            className="font-serif font-light text-white leading-[0.95] tracking-tight"
            style={{ fontSize: 'clamp(36px, 4vw, 52px)', letterSpacing: '-0.02em' }}
          >
            Measured by the outcomes<br />
            <em className="not-italic" style={{ color: '#D4B97A' }}>we deliver for you.</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.04]">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-navy p-10 lg:p-12 flex flex-col gap-3 group hover:bg-navy-light transition-colors duration-300"
            >
              <div
                className="font-serif font-light text-white leading-none"
                style={{ fontSize: 'clamp(52px, 6vw, 80px)', letterSpacing: '-0.03em', color: '#D4B97A' }}
              >
                <CountUp target={m.value} suffix={m.suffix} inView={inView} />
              </div>
              <div className="w-8 h-px bg-gold/40" />
              <p className="text-white font-medium text-[14px] tracking-tight">{m.label}</p>
              <p className="text-white/40 text-[12px] leading-relaxed font-light">{m.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
