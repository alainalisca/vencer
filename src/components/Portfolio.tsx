'use client'

import Link from 'next/link'
import { useState } from 'react'
import Reveal from './Reveal'
import WorkCard from './WorkCard'
import { ALSO_BUILT, CASE_STUDIES, FILTERS, type WorkCategory } from './work-data'

type Props = {
  variant?: 'home-preview' | 'index'
}

export default function Portfolio({ variant = 'home-preview' }: Props) {
  const isIndex = variant === 'index'
  const [filter, setFilter] = useState<'all' | WorkCategory>('all')
  const [touched, setTouched] = useState(false)

  const featured = CASE_STUDIES.find((c) => c.featured) ?? CASE_STUDIES[0]
  const rest = CASE_STUDIES.filter((c) => c.slug !== featured.slug)

  const matches = (cats: WorkCategory[]) => filter === 'all' || cats.includes(filter)
  const showFeatured = matches(featured.categories)
  const visible = isIndex ? rest.filter((c) => matches(c.categories)) : rest.slice(0, 3)

  // The call-to-action tile fills whatever is left of the last row (3 columns on desktop).
  const remainder = visible.length % 3
  const ctaSpan = remainder === 0 ? 3 : 3 - remainder

  const pick = (key: 'all' | WorkCategory) => {
    setFilter(key)
    setTouched(true)
  }

  return (
    <section className="work-section section-vc">
      <div className="container-vc">
        {!isIndex && (
          <Reveal className="section-head">
            <span className="eyebrow">Selected Work</span>
            <h2>Different briefs. One standard.</h2>
            <p className="lead">
              A selection of recent builds, from a training app on both app stores to a nationwide staffing firm.{' '}
              <Link href="/work" style={{ color: 'var(--teal-light)', textDecoration: 'underline', textUnderlineOffset: 4 }}>
                See full case studies →
              </Link>
            </p>
          </Reveal>
        )}

        {isIndex && (
          <Reveal className="work-filters">
            <span className="work-filters-label" id="work-filter-label">Show</span>
            <div className="work-filter-row" role="group" aria-labelledby="work-filter-label">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  className={`work-filter${filter === f.key ? ' is-on' : ''}`}
                  aria-pressed={filter === f.key}
                  onClick={() => pick(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>
        )}

        {showFeatured && (
          <Reveal className="work-featured">
            <WorkCard study={featured} featured long={isIndex} />
          </Reveal>
        )}

        <Reveal stagger as="div" className="work-grid">
          {visible.map((c) => (
            <div key={`${filter}-${c.slug}`} className={`work-cell${touched ? ' is-fresh' : ''}`}>
              <WorkCard study={c} long={isIndex} />
            </div>
          ))}

          {isIndex && (
            <div key={`${filter}-cta`} className={`work-cell work-cell--cta work-cell--span${ctaSpan}${touched ? ' is-fresh' : ''}`}>
              <Link href="/contact" className="work-cta">
                <span className="work-cta-kicker">Next</span>
                <h3>Yours <em>next?</em></h3>
                <p>
                  Tell me about the project in a few sentences. I respond within one business day with a
                  candid read on scope, timeline and price.
                </p>
                <span className="work-link">Start a project <span className="arrow">→</span></span>
              </Link>
            </div>
          )}
        </Reveal>

        {ALSO_BUILT.length > 0 && (
          <Reveal className="work-also">
            <span className="work-also-label">Also built</span>
            <ul className="work-also-list">
              {ALSO_BUILT.map((p) => (
                <li key={p.name}>
                  <span className="work-also-name">{p.name}</span>
                  <span className="work-also-type">
                    {p.type}
                    {p.status && <em>{p.status}</em>}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {!isIndex && rest.length > visible.length && (
          <Reveal className="work-more">
            <Link href="/work" className="work-link">
              See more work <span className="arrow">→</span>
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  )
}
