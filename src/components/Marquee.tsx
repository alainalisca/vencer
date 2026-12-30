import { ALSO_BUILT, CASE_STUDIES } from './work-data'

// The names Vencer has built for. Follows work-data.ts, so a new project appears here too.
// Work still in progress stays out until it launches.
const NAMES = [
  ...CASE_STUDIES.map((c) => c.title),
  ...ALSO_BUILT.filter((p) => !p.status).map((p) => p.name),
]

// Repeated so each half of the track is wider than any screen; the animation slides one half.
const LOOP = Array.from({ length: 6 }, () => NAMES).flat()

export default function Marquee() {
  return (
    <div className="marquee-vc" aria-hidden="true">
      <div className="marquee-track">
        {LOOP.map((item, i) => (
          <span key={i} className="marquee-item">
            {item} <span className="dot"></span>
          </span>
        ))}
      </div>
    </div>
  )
}
