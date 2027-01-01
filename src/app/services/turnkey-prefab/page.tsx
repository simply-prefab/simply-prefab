import Link from 'next/link'
import css from '../../content.module.css'
import { FaqJsonLd } from '@/components/FaqJsonLd'
import { turnkeyExtra, turnkeyFaqs, turnkeyIncluded } from '@/data/turnkey'
import { pageMeta } from '@/lib/seo'
import TurnkeyPrefabPage from '@/views/services/TurnkeyPrefabPage'

const PATH = '/services/turnkey-prefab'
const BASE = 'https://www.simplyprefab.com'

export const metadata = pageMeta(
  PATH,
  "Turnkey Prefab House Construction in India",
  "Turnkey prefab construction from steel structure to finishing: walls, roof, waterproofing, doors, windows, electrical, plumbing, tiles and painting.",
)

// Force dynamic rendering to access context providers
export const dynamic = 'force-dynamic'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Turnkey Prefab Construction',
      serviceType: 'Turnkey prefab house and steel structure construction',
      url: `${BASE}${PATH}`,
      description:
        'Turnkey prefab buildings with a mild steel structure, from walls and roof to electrical, plumbing, tiles and painting.',
      provider: { '@id': `${BASE}/#business` },
      areaServed: { '@type': 'Country', name: 'India' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE}/services` },
        { '@type': 'ListItem', position: 3, name: 'Turnkey Prefab Construction', item: `${BASE}${PATH}` },
      ],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <FaqJsonLd faqs={turnkeyFaqs} />
      <TurnkeyPrefabPage>
        <section className={`${css.page} ${css.section}`}>
          <div className={css.wrap}>
            <h2>What is included in turnkey prefab work?</h2>
            <div className={css.two}>
              <div className={css.card}>
                <h3>Included</h3>
                <ul>{turnkeyIncluded.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
              <div className={css.card}>
                <h3>Extra</h3>
                <ul className={css.gap}>{turnkeyExtra.map((i) => <li key={i}>{i}</li>)}</ul>
                <p>
                  Before you ask for a price, read{' '}
                  <Link href="/blog/what-to-keep-ready-for-prefab-house-quotation" className={css.link}>
                    what to keep ready for a prefab house quotation
                  </Link>.
                </p>
              </div>
            </div>
            <h2 style={{ marginTop: '3rem' }}>Turnkey prefab questions</h2>
            <div className={`${css.faq} ${css.gap}`}>
              {turnkeyFaqs.map((f) => (
                <details key={f.question} className={css.card}>
                  <summary>{f.question}</summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
            <p>
              See our{' '}
              <Link href="/projects" className={css.link}>completed prefab projects</Link>, or read about{' '}
              <Link href="/services/terrace-floor-extension" className={css.link}>adding a floor on your terrace</Link>.
            </p>
          </div>
        </section>
      </TurnkeyPrefabPage>
    </>
  )
}
