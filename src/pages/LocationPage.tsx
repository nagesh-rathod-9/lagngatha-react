import { useLocation, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { getLocationBySlug, SITE_URL, BUSINESS_NAME } from '@/data/locations'

export default function LocationPage() {
  const { pathname } = useLocation()
  // pathname looks like "/wedding-photographer-gangapur" — strip leading slash
  const slug = pathname.replace(/^\//, '')
  const data = getLocationBySlug(slug)

  if (!data) return <Navigate to="/" replace />

  const canonical = `${SITE_URL}/${data.slug}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BUSINESS_NAME,
    url: canonical,
    areaServed: { '@type': 'City', name: data.city },
  }

  return (
    <>
      <Helmet>
        <title>{data.metaTitle}</title>
        <meta name="description" content={data.metaDescription} />
        <meta name="keywords" content={data.keywords} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={data.metaTitle} />
        <meta property="og:description" content={data.metaDescription} />
        <meta property="og:url" content={canonical} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <section>
        <h1>{data.h1}</h1>
        <p>{data.intro}</p>

        {data.venues.length > 0 && (
          <ul>
            {data.venues.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}