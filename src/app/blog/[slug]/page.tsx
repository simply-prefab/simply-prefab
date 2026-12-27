import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import css from '../../content.module.css'
import { FaqJsonLd } from '@/components/FaqJsonLd'
import { blogPosts } from '@/data/blogPosts'
import { pageMeta } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

const BASE = 'https://www.simplyprefab.com'

export const dynamicParams = false

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  return post ? pageMeta(`/blog/${slug}`, post.title, post.description, post.image.src) : {}
}

const showDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  })

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: `${BASE}${post.image.src}`,
    datePublished: post.published,
    dateModified: post.updated ?? post.published,
    mainEntityOfPage: `${BASE}/blog/${post.slug}`,
    author: { '@type': 'Organization', name: 'SimplyPrefab', url: BASE },
    publisher: { '@id': `${BASE}/#business` },
  }

  return (
    <article className={css.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <FaqJsonLd faqs={post.faqs} />
      <div className={css.hero}>
        <div className={css.wrap} style={{ maxWidth: '50rem' }}>
          <p className={css.gap}>
            <Link href="/blog" className={css.link}>All guides</Link>
          </p>
          <h1>{post.title}</h1>
          <p className={css.gap}>
            By the SimplyPrefab team, {showDate(post.updated ?? post.published)}
          </p>
          <div className={`${css.card} ${css.gap}`}>
            <strong>Short answer:</strong> {post.answer}
          </div>
          <Image
            src={post.image.src}
            alt={post.image.alt}
            width={post.image.width}
            height={post.image.height}
            priority
            sizes="(min-width: 800px) 50rem, 100vw"
            className={css.photo}
          />
          {post.sections.map((s) => (
            <section key={s.heading} style={{ marginTop: '2.5rem' }}>
              <h2>{s.heading}</h2>
              {s.intro && <p className={css.gap}>{s.intro}</p>}
              {s.bullets && <ul className={css.gap}>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
              {s.paragraphs?.map((p) => <p key={p} className={css.gap}>{p}</p>)}
            </section>
          ))}
          {post.youtubeId && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${post.youtubeId}`}
              title={`Video: ${post.title}`}
              loading="lazy"
              allowFullScreen
              style={{ width: '100%', aspectRatio: '16 / 9', border: 0, borderRadius: '0.75rem', marginTop: '2rem' }}
            />
          )}
          <section style={{ marginTop: '2.5rem' }}>
            <h2>Frequently asked questions</h2>
            <div className={css.faq}>
              {post.faqs.map((f) => (
                <details key={f.question} className={css.card}>
                  <summary>{f.question}</summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </section>
          <section style={{ marginTop: '2.5rem' }}>
            <h2>Read next</h2>
            <ul>
              {post.related.map((r) => (
                <li key={r.href}><Link href={r.href} className={css.link}>{r.label}</Link></li>
              ))}
            </ul>
          </section>
          {post.sources && post.sources.length > 0 && (
            <section style={{ marginTop: '2.5rem' }}>
              <h2>Sources</h2>
              <ul>
                {post.sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} rel="noopener noreferrer" target="_blank" className={css.link}>{s.label}</a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
      <section className={css.cta}>
        <div className={css.wrap}>
          <h2>Planning a prefab project?</h2>
          <p>Send us your site location, total area and floor plan on WhatsApp.</p>
          <a href="https://wa.me/916366823426" target="_blank" rel="noopener noreferrer" className={css.light}>
            WhatsApp +91 63668 23426
          </a>
        </div>
      </section>
    </article>
  )
}
