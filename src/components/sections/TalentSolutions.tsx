'use client'
import { ArrowUpRight } from 'lucide-react'

const roles = [
  {
    code: 'PM',
    title: 'Project Managers',
    body: 'End-to-end project ownership, stakeholder management, delivery governance and risk mitigation across complex enterprise programmes.',
    frameworks: 'PMP · PRINCE2 · Hybrid',
  },
  {
    code: 'TPM',
    title: 'Technical Project Managers',
    body: 'Leaders who bridge engineering, architecture and business to accelerate technical delivery without sacrificing quality or governance.',
    frameworks: 'Engineering · Platform · Product',
  },
  {
    code: 'SM',
    title: 'Scrum Masters',
    body: 'Agile practitioners who facilitate high-velocity sprints, remove impediments and instil a culture of continuous improvement.',
    frameworks: 'SAFe · Scrum · Kanban',
  },
  {
    code: 'PgM',
    title: 'Program Managers',
    body: 'Cross-functional leaders managing strategic portfolios, programme interdependencies and delivery alignment across multiple workstreams.',
    frameworks: 'Portfolio · Transformation',
  },
  {
    code: 'DM',
    title: 'Delivery Managers',
    body: 'Operational leaders driving predictable outcomes through SLA governance, client communication and team accountability.',
    frameworks: 'Client Delivery · SLA · Operations',
  },
  {
    code: 'DL',
    title: 'Delivery Leaders',
    body: 'Senior executives who shape delivery strategy, build PMO capabilities and lead enterprise-scale transformation programmes.',
    frameworks: 'PMO Head · VP Delivery · C-Suite',
  },
  {
    code: 'PMO',
    title: 'PMO Professionals',
    body: 'Governance specialists who establish reporting discipline, portfolio visibility, delivery controls and executive-ready programme cadence.',
    frameworks: 'Governance · Reporting · Controls',
  },
  {
    code: 'AI PM',
    title: 'AI Project Managers',
    body: 'Project leaders experienced in AI delivery, model implementation, data coordination and cross-functional execution for emerging technology initiatives.',
    frameworks: 'AI Delivery · Data · Automation',
  },
  {
    code: 'PC',
    title: 'Project Co-ordinators',
    body: 'Execution-focused coordinators who support planning, follow-ups, documentation, stakeholder updates and day-to-day project administration.',
    frameworks: 'Coordination · Tracking · Documentation',
  },
]

export default function TalentSolutions() {
  return (
    <section id="talent" className="section-block section-block-white">
      <div className="page-container">
        <div className="section-intro">
          <div>
            <div className="section-label mb-6">Our Talent Solutions</div>
            <h2
              className="section-heading font-serif"
            >
              Delivery professionals<br />
              across every tier<br />
              <em className="not-italic text-gold-gradient">of your organisation.</em>
            </h2>
          </div>
          <p className="section-lead">
            Build balanced teams with the exact capability mix your programme demands — from execution through to strategic leadership.
          </p>
        </div>

        <div className="role-grid">
          {roles.map((role) => (
            <article
              key={role.title}
              className="group role-card card-luxury luxury-shadow"
            >
              {/* Gold top line on hover */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="role-card-top">
                <div
                  className="role-code font-serif"
                >
                  {role.code}
                </div>
                <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight size={14} className="text-gold" />
                </div>
              </div>

              <div className="feature-rule feature-rule-small" />

              <h3 className="feature-title font-serif">{role.title}</h3>
              <p className="feature-body role-body">{role.body}</p>

              <div className="role-tags">
                {role.frameworks.split(' · ').map((f) => (
                  <span key={f} className="text-[10px] font-bold uppercase tracking-wider text-slate/70">{f}</span>
                ))}
              </div>

              <a
                href="#contact"
                className="mt-5 text-[11px] font-bold uppercase tracking-wider text-gold hover:text-gold-dark transition-colors flex items-center gap-1.5"
              >
                Request Profile <ArrowUpRight size={11} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
