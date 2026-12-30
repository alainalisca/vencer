import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHeader from '@/components/PageHeader'
import Portfolio from '@/components/Portfolio'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected case studies from Vencer: Tribe (mobile app), Fundación Masemia (bilingual nonprofit), Blue Chip Staffing (nationwide staffing), La Profe Vero (bilingual booking), Alisca Law (law firm).',
}

export default function WorkPage() {
  return (
    <main>
      <Navbar />

      <PageHeader
        bgImage="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=2000&q=70&auto=format&fit=crop"
        eyebrow="Selected Work"
        title={<>Every brief is different.<br /><em>The standard isn&apos;t.</em></>}
        lead={<>A selection of recent builds: a training app on both app stores, a bilingual foundation, a nationwide staffing firm, a tutor&apos;s booking site and a law firm.</>}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Work' }]}
      />

      <Portfolio variant="index" />

      <section className="contact-section-vc">
        <div className="container-vc">
          <Reveal>
            <div style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto' }}>
              <span className="eyebrow">Start here</span>
              <h2 style={{ marginTop: 14 }}>Tell me about your project.</h2>
              <p style={{ marginTop: 22, color: 'rgba(250,248,243,0.78)' }}>
                A few sentences is enough to start. I&apos;ll respond with a candid take on scope, timeline, and price.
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
