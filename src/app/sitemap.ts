import type { MetadataRoute } from 'next'
import { blogPosts } from '@/data/blogPosts'
import { products } from '@/data/products'

const BASE = 'https://www.simplyprefab.com'

const routes = [
  '',
  '/about',
  '/why-simplyprefab',
  '/services',
  '/services/turnkey-prefab',
  '/services/terrace-floor-extension',
  '/services/prefab-penthouse',
  '/services/wall-panels',
  '/services/upvc-windows',
  '/services/mep-solutions',
  '/services/waterproofing',
  '/services/architecture-design',
  '/models',
  '/models/CompactNest-600',
  '/models/SkyNest-Duplex-1600',
  '/models/RoofDeck-Modern-1500',
  '/models/ModernLoft-Terrace-Home-2200',
  '/models/TriLevel-Modern',
  '/products',
  '/projects',
  '/price-analysis',
  '/faqs',
  '/blog',
  '/careers',
  '/contact',
  '/privacy-policy',
  '/terms-and-conditions',
  '/refund-policy',
]

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...routes.map((path) => ({
      url: `${BASE}${path}`,
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : path.startsWith('/services') || path.startsWith('/models') ? 0.8 : 0.6,
    })),
    ...blogPosts.map((post) => ({
      url: `${BASE}/blog/${post.slug}`,
      lastModified: post.updated ?? post.published,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...products.map((p) => ({
      url: `${BASE}/products/${p.id}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
