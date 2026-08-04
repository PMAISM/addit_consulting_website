'use client'
import { motion } from 'framer-motion'

const companies = [
  'HCL Technologies', 'TCS', 'Capgemini', 'IBM', 'Deloitte',
  'Tech Mahindra', 'Wipro', 'Infosys', 'Accenture', 'Cognizant',
  'LTIMindtree', 'Mphasis', 'Hexaware', 'Persistent', 'KPIT',
]

const doubled = [...companies, ...companies]

export default function TrustedBy() {
  return (
    <section className="bg-white py-16 border-b border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 md:px-12 lg:px-16 mb-10 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate/60">
          Trusted by Enterprise Delivery Teams
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        <div
          className="flex gap-16 items-center whitespace-nowrap"
          style={{ animation: 'marquee-lux 45s linear infinite', width: 'max-content' }}
        >
          {doubled.map((name, i) => (
            <span
              key={i}
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-charcoal/25 hover:text-charcoal/50 transition-colors cursor-default flex-shrink-0"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee-lux {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
