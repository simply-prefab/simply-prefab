import Image from 'next/image'
import Link from 'next/link'
import { FaqJsonLd } from '@/components/FaqJsonLd'
import {
  benefits,
  buildingChecks,
  costFactors,
  included,
  notIncluded,
  steps,
  terraceFaqs,
  terraceProjects,
} from '@/data/terraceExtension'
import { pageMeta } from '@/lib/seo'
import css from './page.module.css'

const PATH = '/services/terrace-floor-extension'
const URL = `https://www.simplyprefab.com${PATH}`
const WHATSAPP =
  'https://wa.me/916366823426?text=Hi%2C%20I%20want%20to%20add%20a%20floor%20on%20my%20terrace.'

export const metadata = pageMeta(
  PATH,
  'Terrace Floor Extension with Prefab Steel',
  'Add a floor on your terrace with a lightweight steel structure and prefab panels. Turnkey work across India, 10-year structural warranty.',
  '/images/terrace/terrace-extension-share-image.jpg',
)

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Terrace Floor Extension',
      serviceType: 'Prefab terrace floor extension',
      url: URL,
      description:
        'Turnkey terrace floor extensions using a mild steel structure and lightweight prefab wall panels.',
      provider: { '@id': 'https://www.simplyprefab.com/#business' },
      areaServed: { '@type': 'Country', name: 'India' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.simplyprefab.com' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.simplyprefab.com/services' },
        { '@type': 'ListItem', position: 3, name: 'Terrace Floor Extension', item: URL },
      ],
    },
  ],
}

export default function TerraceFloorExtensionPage() {
  return (
    <div className={css.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <FaqJsonLd faqs={terraceFaqs} />

      <section className={css.hero}>
        <div className={`${css.wrap} ${css.heroGrid}`}>
          <div>
            <h1>
              Terrace Floor Extension with Prefab Steel Structure
            </h1>
            <p className={css.gap}>
              Need more space but don&apos;t want to rebuild? SimplyPrefab adds a complete new floor on
              your existing terrace using a mild steel structure and lightweight wall panels. We handle
              the work from structure to finishing and hand over the keys.
            </p>
            <ul>
              <li>100+ projects completed since 2012</li>
              <li>10-year structural warranty and 1-year workmanship warranty</li>
              <li>Typical timeline from 60 days, depending on size and location</li>
            </ul>
            <div className={css.buttons}>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={css.primary}>
                WhatsApp us your terrace size
              </a>
              <Link href="/contact" className={css.secondary}>
                Book a paid consultation
              </Link>
            </div>
          </div>
          <Image
            src="/images/terrace/terrace-extension-steel-frame-wall-panels.webp"
            alt="Steel frame and prefab wall panels installed on an existing terrace"
            width={1600}
            height={900}
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={css.heroImage}
          />
        </div>
      </section>

      <section className={`${css.section} ${css.white}`}>
        <div className={css.wrap}>
          <h2>Why build a terrace floor with prefab?</h2>
          <div className={css.two}>
            {benefits.map((b) => (
              <div key={b.title} className={css.card}>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={css.section}>
        <div className={css.wrap}>
          <h2>Can your building take another floor?</h2>
          <p className={css.gap}>
            This is the first thing to settle, before design or price. These points decide it:
          </p>
          <ol className={`${css.two} ${css.gap}`}>
            {buildingChecks.map((c) => (
              <li key={c.title} className={css.card}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ol>
          <p>
            A qualified structural engineer should check the building before work starts. If it
            isn&apos;t suitable for another floor, it is better to know that before you spend on design.
          </p>
        </div>
      </section>

      <section className={`${css.section} ${css.white}`}>
        <div className={css.wrap}>
          <h2>What is included</h2>
          <div className={`${css.two} ${css.gap}`}>
            <div className={css.card}>
              <h3>Included in turnkey work</h3>
              <ul>{included.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className={css.card}>
              <h3>
                Not included unless stated in your quotation
              </h3>
              <ul>{notIncluded.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
          <p>
            We take up terrace floors as complete turnkey projects. We do not do slab-only or
            roofing-only work.
          </p>
        </div>
      </section>

      <section className={css.section}>
        <div className={css.wrap}>
          <h2>Terrace and floor extensions we have completed</h2>
          <div className={css.tableWrap}>
            <table>
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Work</th>
                  <th>Area</th>
                </tr>
              </thead>
              <tbody>
                {terraceProjects.map((p) => (
                  <tr key={p.name + p.area}>
                    <td>{p.name}</td>
                    <td>{p.work}</td>
                    <td>{p.area}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href="/projects" className={css.link}>
            See all completed projects
          </Link>

          <article className={`${css.card} ${css.case}`}>
            <h3>
              Case study: Mr. Dharani Balan&apos;s terrace house, Trichy
            </h3>
            <p>
              <strong>The client:</strong> Mr. Dharani Balan, a civil engineer, chose SimplyPrefab for his
              own terrace project.
            </p>
            <p>
              <strong>The building:</strong> a house with a load-bearing ground floor, a first floor with
              a slab, and a colour-coated sheet roof on the second floor.
            </p>
            <p>
              <strong>The problem:</strong> the lanes were very narrow, with no open space for lifting.
              Steel and panels had to go up through a gap of only 2 to 3 feet, and work was possible only
              at night.
            </p>
            <p>
              <strong>The result:</strong> the team planned the lifting around that gap and completed the
              1,200 sq ft terrace project.
            </p>
          </article>
        </div>
      </section>

      <section className={`${css.section} ${css.white}`}>
        <div className={css.wrap}>
          <h2>How the work happens</h2>
          <ol className={css.steps}>
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className={css.num}>
                  {i + 1}
                </span>
                <p>
                  <strong>{s.title}.</strong> {s.text}
                </p>
              </li>
            ))}
          </ol>
          <div className={css.two}>
            <figure>
              <Image
                src="/images/terrace/terrace-steel-structure-roof-trusses.webp"
                alt="Mild steel columns and roof trusses for a terrace floor extension"
                width={1600}
                height={720}
                sizes="(min-width: 768px) 50vw, 100vw"
                className={css.photo}
              />
              <figcaption>Steel columns and roof trusses</figcaption>
            </figure>
            <figure>
              <Image
                src="/images/terrace/prefab-roof-panels-parapet.webp"
                alt="Prefab roof panels laid with a finished parapet on a terrace"
                width={718}
                height={644}
                sizes="(min-width: 768px) 50vw, 100vw"
                className={css.photo}
              />
              <figcaption>Roof panels and parapet</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className={css.section}>
        <div className={css.wrap}>
          <h2>What decides the cost?</h2>
          <p className={css.gap}>
            There is no single rate per square foot for terrace work. Your price depends on:
          </p>
          <ul className={css.gap}>{costFactors.map((x) => <li key={x}>{x}</li>)}</ul>
          <p>For an accurate quotation, keep a floor plan with dimensions and wall height ready.</p>
        </div>
      </section>

      <section className={`${css.section} ${css.white}`}>
        <div className={css.wrap}>
          <h2>Frequently asked questions</h2>
          <div className={css.faq}>
            {terraceFaqs.map((f) => (
              <details key={f.question} className={css.card}>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={css.cta}>
        <div className={css.wrap}>
          <h2>Plan your terrace floor</h2>
          <p>
            Send us your site location, terrace size, number of existing floors and building age. We will
            review your requirement and get back to you.
          </p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className={css.light}
          >
            WhatsApp +91 63668 23426
          </a>
        </div>
      </section>
    </div>
  )
}
