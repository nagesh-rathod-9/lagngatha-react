// ============================================================================
// LOCATION SEO CONFIG — lagngatha.in
// ============================================================================
// HOW THIS WORKS:
// 1. You fill in real details for each city in `cityData` below (venues,
//    real shoot count, real testimonial line). Do NOT publish a page with an
//    [ADD: ...] placeholder still in it — duplicate/templated pages with no
//    real local content are exactly what Google's algorithm deprioritizes.
// 2. The generator at the bottom builds BOTH a "wedding-photographer-<slug>"
//    and "pre-wedding-photographer-<slug>" page for every city automatically,
//    with different H1/intro phrasing per type — so you don't hand-write 56
//    near-duplicate objects.
// 3. LocationPage.tsx does NOT need to change — it still just does
//    `locations.find(l => l.slug === slug)` against the exported array below.
// ============================================================================

export const SITE_URL = 'https://www.lagngatha.in'
export const BUSINESS_NAME = 'Lagngatha Photo & Films'

export type PageType = 'wedding' | 'prewedding'

export interface LocationData {
  slug: string
  city: string
  pageType: PageType
  h1: string
  metaTitle: string
  metaDescription: string
  intro: string
  keywords: string
  venues: string[]
  isPrimary: boolean // true = your 3 core base cities, gets more internal links
}

// ----------------------------------------------------------------------------
// STEP 1 — Fill in real info per city. This is the ONLY section you should
// need to keep editing over time. Add more cities by adding more entries.
// ----------------------------------------------------------------------------

interface CitySeed {
  slug: string           // used as citySlug in the URL, e.g. "gangapur"
  city: string            // display name, e.g. "Gangapur"
  altName?: string        // e.g. "(Aurangabad)" for Sambhajinagar, "(Ahmednagar)" for Ahilyanagar
  region: string           // used in intro copy, e.g. "Chhatrapati Sambhajinagar district"
  isPrimary?: boolean
  weddingsShot?: number    // [ADD: real number] — omit if unknown, copy will skip the claim
  venues: string[]         // [ADD: real venue/lawn/hall names you've actually shot at]
}

const cityData: CitySeed[] = [
  // ---- Primary / base cities ----
  {
    slug: 'gangapur',
    city: 'Gangapur',
    region: 'Chhatrapati Sambhajinagar district',
    isPrimary: true,
    weddingsShot: 80,
    venues: ['[ADD: Venue name, Gangapur]', '[ADD: Venue name, Gangapur]'],
  },
  {
    slug: 'chhatrapati-sambhajinagar',
    city: 'Chhatrapati Sambhajinagar',
    altName: 'Aurangabad',
    region: 'Marathwada region',
    isPrimary: true,
    venues: ['[ADD: Venue name, Sambhajinagar]', '[ADD: Venue name, Sambhajinagar]'],
  },
  {
    slug: 'ahilyanagar',
    city: 'Ahilyanagar',
    altName: 'Ahmednagar',
    region: 'Ahilyanagar district',
    isPrimary: true,
    venues: ['[ADD: Venue name, Ahilyanagar]', '[ADD: Venue name, Ahilyanagar]'],
  },

  // ---- Nearby towns / talukas ----
  { slug: 'shirdi', city: 'Shirdi', region: 'Ahilyanagar district', venues: ['[ADD: Venue name, Shirdi]'] },
  { slug: 'rahata', city: 'Rahata', region: 'Ahilyanagar district', venues: ['[ADD: Venue name, Rahata]'] },
  { slug: 'kopargaon', city: 'Kopargaon', region: 'Ahilyanagar district', venues: ['[ADD: Venue name, Kopargaon]'] },
  { slug: 'shrigonda', city: 'Shrigonda', region: 'Ahilyanagar district', venues: ['[ADD: Venue name, Shrigonda]'] },
  { slug: 'newasa', city: 'Newasa', region: 'Ahilyanagar district', venues: ['[ADD: Venue name, Newasa]'] },
  { slug: 'paithan', city: 'Paithan', region: 'Chhatrapati Sambhajinagar district', venues: ['[ADD: Venue name, Paithan]'] },
  { slug: 'vaijapur', city: 'Vaijapur', region: 'Chhatrapati Sambhajinagar district', venues: ['[ADD: Venue name, Vaijapur]'] },
  { slug: 'sillod', city: 'Sillod', region: 'Chhatrapati Sambhajinagar district', venues: ['[ADD: Venue name, Sillod]'] },
  { slug: 'kannad', city: 'Kannad', region: 'Chhatrapati Sambhajinagar district', venues: ['[ADD: Venue name, Kannad]'] },
  { slug: 'phulambri', city: 'Phulambri', region: 'Chhatrapati Sambhajinagar district', venues: ['[ADD: Venue name, Phulambri]'] },
  { slug: 'khuldabad', city: 'Khuldabad', region: 'Chhatrapati Sambhajinagar district', venues: ['[ADD: Venue name, Khuldabad]'] },
  { slug: 'daulatabad', city: 'Daulatabad', region: 'Chhatrapati Sambhajinagar district', venues: ['[ADD: Venue name, Daulatabad]'] },
  { slug: 'karmad', city: 'Karmad', region: 'Chhatrapati Sambhajinagar district', venues: ['[ADD: Venue name, Karmad]'] },
  { slug: 'jalna', city: 'Jalna', region: 'Marathwada region', venues: ['[ADD: Venue name, Jalna]'] },
  { slug: 'beed', city: 'Beed', region: 'Marathwada region', venues: ['[ADD: Venue name, Beed]'] },
  { slug: 'georai', city: 'Georai', region: 'Beed district', venues: ['[ADD: Venue name, Georai]'] },
  { slug: 'manmad', city: 'Manmad', region: 'Nashik district', venues: ['[ADD: Venue name, Manmad]'] },
  { slug: 'yeola', city: 'Yeola', region: 'Nashik district', venues: ['[ADD: Venue name, Yeola]'] },
  { slug: 'nashik', city: 'Nashik', region: 'North Maharashtra', venues: ['[ADD: Venue name, Nashik]'] },
  { slug: 'shevgaon', city: 'Shevgaon', region: 'Ahilyanagar district', venues: ['[ADD: Venue name, Shevgaon]'] },
  { slug: 'pathardi', city: 'Pathardi', region: 'Ahilyanagar district', venues: ['[ADD: Venue name, Pathardi]'] },
  { slug: 'akole', city: 'Akole', region: 'Ahilyanagar district', venues: ['[ADD: Venue name, Akole]'] },
  { slug: 'rahuri', city: 'Rahuri', region: 'Ahilyanagar district', venues: ['[ADD: Venue name, Rahuri]'] },
  { slug: 'shrirampur', city: 'Shrirampur', region: 'Ahilyanagar district', venues: ['[ADD: Venue name, Shrirampur]'] },
  { slug: 'sangamner', city: 'Sangamner', region: 'Ahilyanagar district', venues: ['[ADD: Venue name, Sangamner]'] },
  { slug: 'ellora', city: 'Ellora', region: 'Chhatrapati Sambhajinagar district', venues: ['[ADD: Venue name, Ellora]'] },

  // ---- Extended reach (destination / travel shoots) ----
  { slug: 'pune', city: 'Pune', region: 'Western Maharashtra', venues: ['[ADD: Venue name, Pune, if applicable]'] },
]

// ----------------------------------------------------------------------------
// STEP 2 — Copy templates. Varied per pageType so wedding vs pre-wedding
// pages for the SAME city aren't literal duplicates of each other.
// Keeping the *structure* varied here is fine for SEO; the [ADD:] venue/
// count facts inside must still be real per city — that's what makes each
// city page unique from every other city page.
// ----------------------------------------------------------------------------

function buildEntry(seed: CitySeed, pageType: PageType): LocationData {
  const cityLabel = seed.altName ? `${seed.city} (${seed.altName})` : seed.city
  const prefix = pageType === 'wedding' ? 'wedding-photographer' : 'pre-wedding-photographer'
  const slug = `${prefix}-${seed.slug}`

  const shootsLine = seed.weddingsShot
    ? `We've shot ${seed.weddingsShot}+ weddings in and around ${seed.city}.`
    : `We regularly shoot weddings across ${seed.city} and nearby areas.`

  const h1 =
    pageType === 'wedding'
      ? `Wedding Photographer in ${cityLabel}`
      : `Pre-Wedding Photographer in ${cityLabel}`

  const metaTitle =
    pageType === 'wedding'
      ? `Best Wedding Photographer in ${cityLabel} | ${BUSINESS_NAME}`
      : `Pre-Wedding Shoot Photographer in ${cityLabel} | ${BUSINESS_NAME}`

  const intro =
    pageType === 'wedding'
      ? `${shootsLine} Based in Gangapur and serving all of ${seed.region}, ${BUSINESS_NAME} specializes in candid wedding photography and cinematic wedding films in ${cityLabel}. ${seed.venues[0]}`
      : `Planning a pre-wedding shoot in ${cityLabel}? ${BUSINESS_NAME} creates candid, story-driven pre-wedding photos and films across ${seed.region}, with locations picked to match your story. ${seed.venues[0]}`

  const metaDescription =
    pageType === 'wedding'
      ? `Candid wedding photography & cinematic films in ${cityLabel} by ${BUSINESS_NAME}. Serving ${seed.region}. Book your date now.`
      : `Pre-wedding photo & video shoots in ${cityLabel} by ${BUSINESS_NAME}. Candid, cinematic style across ${seed.region}. Check availability.`

  const keywordSet =
    pageType === 'wedding'
      ? [
          `wedding photographer ${seed.city}`,
          `best wedding photographer in ${seed.city}`,
          `candid wedding photography ${seed.city}`,
          seed.altName ? `wedding photographer ${seed.altName}` : null,
          `wedding photographer near ${seed.city}`,
          `top wedding photographer ${seed.city} Maharashtra`,
        ]
      : [
          `pre-wedding photographer ${seed.city}`,
          `pre-wedding shoot ${seed.city}`,
          `candid pre-wedding photography ${seed.city}`,
          seed.altName ? `pre-wedding photographer ${seed.altName}` : null,
          `pre-wedding shoot locations near ${seed.city}`,
        ]

  return {
    slug,
    city: seed.city,
    pageType,
    h1,
    metaTitle,
    metaDescription,
    intro,
    keywords: keywordSet.filter(Boolean).join(', '),
    venues: seed.venues,
    isPrimary: !!seed.isPrimary,
  }
}

// ----------------------------------------------------------------------------
// STEP 3 — Generated output. This is what LocationPage.tsx imports.
// ----------------------------------------------------------------------------

export const locations: LocationData[] = cityData.flatMap((seed) => [
  buildEntry(seed, 'wedding'),
  buildEntry(seed, 'prewedding'),
])

// Convenience lookup used by LocationPage.tsx
export function getLocationBySlug(slug: string): LocationData | undefined {
  return locations.find((l) => l.slug === slug)
}

// Used by the sitemap generator script — see sitemap note below.
export const allLocationUrls = locations.map((l) => `${SITE_URL}/${l.slug}`)