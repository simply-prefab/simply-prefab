import type { Metadata } from 'next'

const BASE = 'https://www.simplyprefab.com'
const DEFAULT_IMAGE = '/images/hero/house.jpg'

/** Page metadata with a self-referencing canonical and matching social tags. */
export function pageMeta(
  path: string,
  title: string,
  description: string,
  image: string = DEFAULT_IMAGE,
): Metadata {
  const fullTitle = title.includes('SimplyPrefab') ? title : `${title} | SimplyPrefab`
  const url = path === '/' ? BASE : `${BASE}${path}`
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: 'SimplyPrefab',
      url,
      title: fullTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image] },
  }
}
