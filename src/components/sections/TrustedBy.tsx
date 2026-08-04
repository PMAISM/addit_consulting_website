'use client'

const companies = [
  'HCL Technologies', 'TCS', 'Capgemini', 'IBM', 'Deloitte',
  'Tech Mahindra', 'Wipro', 'Infosys', 'Accenture', 'Cognizant',
  'LTIMindtree', 'Mphasis', 'Hexaware', 'Persistent', 'KPIT',
]

const doubled = [...companies, ...companies]

export default function TrustedBy() {
  return (
    <section className="bg-cream py-14 border-b border-border overflow-hidden">

      <div className="max-w-7xl mx-auto px-8 md:px-12 lg:px-16 mb-9 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-charcoal/30">
          Trusted by enterprise delivery teams
        </p>
      </div>

      <div className="relative">
        {/* Fade edges match section background */}
        <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-cream to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-cream to-transparent z-10 pointer-events-none" />

        <div
          className="flex gap-14 items-center whitespace-nowrap"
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
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
