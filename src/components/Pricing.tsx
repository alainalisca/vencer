import Reveal from './Reveal'

const TIERS = [
  {
    label: 'Start',
    title: 'Landing Site',
    amt: 'From $750',
    unit: '',
    desc: 'A one-page site — your pitch, your offer, one clear call to action. Custom-designed, mobile-first, launched in about a week.',
  },
  {
    label: 'Most common',
    title: 'Business Website',
    amt: 'From $1,500',
    unit: '',
    desc: 'A multi-page marketing site with a content system you can edit yourself. Scoped to fit — most land between $1,500 and $7,500.',
    featured: true,
  },
  {
    label: 'Software',
    title: 'Web Application',
    amt: 'From $8,000',
    unit: '',
    desc: 'Accounts, databases, payments, booking, internal tools. Scoped after a paid discovery, so the price is a real number — not a guess.',
  },
  {
    label: 'AI',
    title: 'Readiness Assessment',
    amt: '$2,500',
    unit: '– $5,000',
    desc: 'A fixed-scope audit of where AI and automation can save you time, with a practical roadmap you can act on — with me or without.',
  },
]

export default function Pricing() {
  return (
    <Reveal stagger as="div" className="pricing-grid">
      {TIERS.map((t) => (
        <div key={t.title} className={`price-card ${t.featured ? 'featured' : ''}`}>
          <span className="label">{t.label}</span>
          <h3>{t.title}</h3>
          <div className="amt">{t.amt}<span className="unit">{t.unit}</span></div>
          <p>{t.desc}</p>
        </div>
      ))}
    </Reveal>
  )
}
