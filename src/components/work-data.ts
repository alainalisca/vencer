export type WorkCategory = 'app' | 'nonprofit' | 'pro' | 'bilingual'

export type ReelFrame = {
  src: string
  w: number
  h: number
  caption: string
  alt: string
}

export type CaseStudy = {
  slug: string
  title: string
  /** Address shown in the card's browser bar. */
  domain: string
  /** Small tags shown above the title. */
  chips: string[]
  /** One mono line under the title: the fact a prospect should remember. */
  result: string
  blurb: string
  blurbLong: string
  /** Card image, also the case-study hero background. 16:10 for grid cards. */
  image: string
  /** Optional tall capture. When present the card scrolls through it on hover. */
  scroll?: string
  /** Optional figures shown on the featured card. */
  stats?: { n: string; label: string }[]
  categories: WorkCategory[]
  badge?: string
  liveUrl?: string
  featured?: boolean
  /** Optional screenshots shown as a strip on the case-study page. */
  reel?: ReelFrame[]
}

export const FILTERS: { key: 'all' | WorkCategory; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'app', label: 'Apps' },
  { key: 'nonprofit', label: 'Nonprofit' },
  { key: 'pro', label: 'Professional services' },
  { key: 'bilingual', label: 'Bilingual' },
]

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'tribe',
    title: 'Tribe',
    domain: 'tribelatam.com',
    chips: ['Mobile app', 'iOS + Android', 'ES / EN'],
    result: 'Next.js · Supabase · Stripe · Live on both app stores',
    blurb: 'A training app that puts people in the same session: athletes, named instructors and partner gyms. One product covers the marketing site, the app and an episode series.',
    blurbLong: 'A training app that puts people in the same session: athletes, named instructors and partner gyms. One product covers the marketing site, the app, an episode series recorded in real sessions, and an operations tool for instructors now in development.',
    image: '/images/tribe.v5.jpg',
    scroll: '/images/tribe-scroll.v1.webp',
    stats: [
      { n: '22', label: 'Sports' },
      { n: '3', label: 'Gyms & partners' },
      { n: '2', label: 'App stores' },
    ],
    categories: ['app', 'bilingual'],
    liveUrl: 'https://tribelatam.com',
    featured: true,
    reel: [
      { src: '/images/reel/tribe-sports.jpg', w: 1200, h: 653, caption: 'The sports index', alt: 'Tribe sports index listing Hyrox, CrossFit, boxing and combat in large type' },
      { src: '/images/reel/tribe-people.jpg', w: 1200, h: 675, caption: 'Real sessions, real people', alt: 'Photo grid of athletes training in partner gyms and outdoors' },
      { src: '/images/reel/tribe-band.jpg', w: 1200, h: 533, caption: 'The brand statement', alt: 'Bright green band with the headline: more than an app, it is your people' },
      { src: '/images/reel/tribe-tv.jpg', w: 1200, h: 718, caption: 'Tribe.TV episodes', alt: 'Tribe.TV section with a featured episode and an episode list' },
    ],
  },
  {
    slug: 'fundacion-masemia',
    title: 'Fundación Masemia',
    domain: 'masemia.org',
    chips: ['Nonprofit', 'ES / EN'],
    result: 'Spanish first · English toggle · 7 ways to give',
    blurb: 'A community foundation’s site: stories, programs and seven giving paths, written in Spanish first with English one tap away.',
    blurbLong: 'A community foundation’s site: the promise to donors up front, stories told by the people in them, four programs and seven giving paths. Written in Spanish first, with English one tap away.',
    image: '/images/masemia.v1.jpg',
    categories: ['nonprofit', 'bilingual'],
    badge: 'New',
    liveUrl: 'https://masemia.org',
    reel: [
      { src: '/images/reel/masemia-promise.jpg', w: 1200, h: 750, caption: 'The promise to donors', alt: 'Card stating that donations go directly to the children, above a section on how the foundation works' },
      { src: '/images/reel/masemia-stats.jpg', w: 1200, h: 750, caption: 'Numbers set in large serif', alt: 'Large serif figures: 6 years, 100 plus children and young people, 4 areas of work' },
      { src: '/images/reel/masemia-give.jpg', w: 1200, h: 750, caption: 'Seven ways to give', alt: 'Giving options with a featured monthly donation card and smaller cards below' },
    ],
  },
  {
    slug: 'blue-chip-staffing',
    title: 'Blue Chip Staffing',
    domain: 'bluechipstaff.com',
    chips: ['B2B staffing'],
    result: 'Multi-page · 5 service lines',
    blurb: 'A nationwide staffing firm with separate paths for employers and job seekers, built to qualify inbound before the first call.',
    blurbLong: 'A nationwide staffing firm across five service lines: contract, contract-to-hire, payrolling, direct hire and executive search. Separate paths for employers and job seekers qualify inbound before the first call.',
    image: '/images/bluechipstaff.v3.jpg',
    categories: ['pro'],
    liveUrl: 'https://www.bluechipstaff.com',
  },
  {
    slug: 'la-profe-vero',
    title: 'La Profe Vero',
    domain: 'laprofevero.com',
    chips: ['Bilingual', 'Booking'],
    result: 'next-intl · Booking in under 90 seconds',
    blurb: 'A Spanish tutor’s own site in place of a marketplace profile: lessons, tiered pricing, a shop and a free-trial booking flow.',
    blurbLong: 'A Spanish tutor’s own site in place of a marketplace profile: lessons, tiered pricing, a shop and a free-trial booking flow, with warm Colombian branding tailored to her audience.',
    image: '/images/laprofevero.v3.jpg',
    categories: ['pro', 'bilingual'],
    liveUrl: 'https://laprofevero.com',
  },
  {
    slug: 'alisca-law',
    title: 'Alisca Law',
    domain: 'aliscalaw.com',
    chips: ['Law firm'],
    result: 'Next.js · Fees quoted before work begins',
    blurb: 'An operating law firm for contract and transactional work. Three service lines, a consultation flow and an identity built around one monogram.',
    blurbLong: 'An operating law firm for contract and transactional work. Three service lines, a consultation flow that states the fee before any work begins, and an identity built around one monogram.',
    image: '/images/aliscalaw.v3.jpg',
    categories: ['pro'],
    liveUrl: 'https://aliscalaw.com',
    reel: [
      { src: '/images/reel/alisca-services.jpg', w: 1100, h: 648, caption: 'Three service lines', alt: 'Services section with three cards: business and contracts, technology and SaaS, contract counsel on retainer' },
    ],
  },
]

/**
 * Work without a full case study. Shown as a plain row of names under the
 * cards, so the case studies read as highlights of a longer list.
 * Name and type only: no links, no screenshots.
 */
export type AlsoBuilt = { name: string; type: string; status?: string }

export const ALSO_BUILT: AlsoBuilt[] = [
  { name: 'Paws and Pets Play Club', type: 'Pet care' },
  { name: 'Jay Essentials', type: 'Vending service' },
  { name: 'Crownstone Executive Search', type: 'Executive search', status: 'In progress' },
]

export function getNextPrev(slug: string) {
  const i = CASE_STUDIES.findIndex((c) => c.slug === slug)
  if (i === -1) return { prev: null, next: null }
  const prev = CASE_STUDIES[(i - 1 + CASE_STUDIES.length) % CASE_STUDIES.length]
  const next = CASE_STUDIES[(i + 1) % CASE_STUDIES.length]
  return { prev, next }
}
