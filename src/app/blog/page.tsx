import Image from 'next/image'
import Link from 'next/link'
import css from '../content.module.css'
import { blogPosts } from '@/data/blogPosts'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta(
  '/blog',
  'Prefab Construction Guides',
  'Clear answers on prefab homes, terrace floors, wall panels and steel structures in India, written by the SimplyPrefab team.',
)

export default function BlogIndex() {
  return (
    <div className={css.page}>
      <section className={css.hero}>
        <div className={css.wrap}>
          <h1>Prefab Construction Guides</h1>
          <p className={css.gap}>
            Clear answers to the questions people ask before they build with prefab.
          </p>
          <div className={css.two}>
            {blogPosts.map((post) => (
              <article key={post.slug} className={css.card}>
                <Image
                  src={post.image.src}
                  alt={post.image.alt}
                  width={post.image.width}
                  height={post.image.height}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className={css.photo}
                />
                <h2 style={{ fontSize: '1.4rem', margin: '1.25rem 0 0.5rem' }}>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
