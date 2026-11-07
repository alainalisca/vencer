import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHeader from '@/components/PageHeader'
import Pricing from '@/components/Pricing'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Transparent rates for custom websites and web applications. Fixed scope, fixed price, no discovery-call gatekeeping.',
}

const CARE = [
  {
    label: 'Basic',
    title: 'Care · Basic',
    amt: '$75',
    unit: '/ mo',
    desc: 'Hosting, security patches, uptime monitoring, and small text or image edits each month. The essentials, handled.',
  },
  {
    label: 'Plus · popular',
    title: 'Care · Plus',
    amt: '$150',
    unit: '/ mo',
    desc: 'Everything in Basic, plus regular content updates and priority turnaround on your requests.',
    featured: true,
  },
  {
    label: 'Pro',
    title: 'Care · Pro',
    amt: '$300',
    unit: '/ mo',
    desc: 'Everything in Plus, plus monthly improvements and a quarterly performance & analytics check-in.',
  },
]

const INCLUDED = [
  { title: 'Work-for-hire IP assignment', body: 'You own the code, the design, the content, and the rights — no questions, no carve-outs, no licensing fees.' },
  { title: 'Source code & deployment access', body: 'You get the GitHub repo, the Vercel project, the domain registrar credentials. If we ever part ways, you walk with everything.' },
  { title: 'Fixed scope & fixed price', body: 'The scope of work and the price are signed before development starts. Anything new is a change order, quoted and approved before I build it.' },
  { title: 'Pre-launch review window', body: 'Revision rounds on staging before launch — one on a landing site, two on larger builds. Most projects need fewer.' },
  { title: '30 days of post-launch fixes', body: 'Anything that breaks because of how it was built is fixed at no charge for 30 days after launch.' },
  { title: 'Bilingual capability', body: 'EN/ES communication and copy review at no upcharge. Full bilingual site builds run +$400 to base scope.' },
]

export default function PricingPage() {
  return (
    <main>
      <Navbar />

      <PageHeader
        bgImage="https://images.unsplash.com/photo-1517502884422-41eaead166d4?w=2000&q=70&auto=format&fit=crop"
        eyebrow="Transparent Rates"
        title={<>No discovery-call gatekeeping.<br /><em>Prices listed.</em></>}
        lead={<>Fixed scope, fixed price, signed before any work starts. These are starting points based on past projects — your number lands once we&apos;ve talked through what you actually need.</>}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Pricing' }]}
      />

      <section className="pricing-section section-vc">
        <div className="container-vc">
          <Pricing />

          <Reveal style={{ marginTop: 72, maxWidth: 640 }}>
            <span className="eyebrow">Care plans</span>
            <h2 style={{ marginTop: 14 }}>Keep it sharp after launch.</h2>
            <p className="muted" style={{ marginTop: 16 }}>
              Every build can roll into a monthly plan, so updates, patches, and small changes have a home instead of piling up — or landing on you. Month-to-month, cancel anytime.
            </p>
          </Reveal>
          <Reveal stagger as="div" className="care-grid" style={{ marginTop: 28 }}>
            {CARE.map((c) => (
              <div key={c.title} className={`price-card ${c.featured ? 'featured' : ''}`}>
                <span className="label">{c.label}</span>
                <h3>{c.title}</h3>
                <div className="amt">{c.amt}<span className="unit">{c.unit}</span></div>
                <p>{c.desc}</p>
              </div>
            ))}
          </Reveal>

          <Reveal className="pricing-includes" style={{ marginTop: 70 }}>
            <h3>What every engagement includes — at no extra charge.</h3>
            <div className="pricing-includes-grid">
              {INCLUDED.map((it) => (
                <div key={it.title} className="pricing-includes-item">
                  <h4>{it.title}</h4>
                  <p>{it.body}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <div style={{ maxWidth: 760, margin: '70px auto 0' }}>
            <Reveal>
              <span className="eyebrow">Notes & FAQ</span>
              <h2 style={{ marginTop: 14 }}>A few questions worth answering up front.</h2>
              <p className="muted" style={{ marginTop: 24 }}>
                <strong>Why a range and not a fixed price?</strong> Because every project is different in scope. The range is honest. Once we talk through what you actually need, the proposal is a single number, in writing, before any work starts.
              </p>
              <p className="muted">
                <strong>What happens if the scope changes mid-project?</strong> The scope and price are fixed in writing before I start. Anything new that comes up after that is a change order — quoted and approved before I build it — so the number we agreed on stays the number you pay.
              </p>
              <p className="muted">
                <strong>Is the discovery call free?</strong> The first 30-minute conversation is free. Detailed scoping for a web application is a paid discovery — typically $1,000–$1,500, credited toward the build if you proceed.
              </p>
              <p className="muted">
                <strong>Can I pay in installments?</strong> Smaller projects are paid in two installments — 50% to start, 50% on launch. Web applications are split across milestones. Care plans are billed monthly in advance. If spreading a fixed price out makes it easier, ask — payment plans are available.
              </p>
              <p className="muted">
                <strong>What if my project doesn&apos;t fit any of these?</strong> Talk to me anyway. The categories are how most projects shake out, not a wall.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="contact-section-vc">
        <div className="container-vc">
          <Reveal>
            <div style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto' }}>
              <span className="eyebrow">Sounds about right?</span>
              <h2 style={{ marginTop: 14 }}>Let&apos;s talk specifics.</h2>
              <p style={{ marginTop: 22, color: 'rgba(250,248,243,0.78)' }}>
                Tell me about the project and I&apos;ll come back with a real number — not a range — within one business day.
              </p>
              <Link href="/contact" className="btn-vc btn-vc-teal" style={{ marginTop: 30 }}>
                Start a Project <span className="arrow">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}
