import { pageMeta } from '@/lib/seo'
import BlogPage from '@/views/BlogPage'

// Hidden from search until real articles replace the placeholder posts
export const metadata = {
  ...pageMeta(
  "/blog",
  "Prefab Construction Blog",
  "Guides, costs and tips on prefab and steel structure construction in India from the SimplyPrefab team.",
  ),
  robots: { index: false, follow: true },
}

// Force dynamic rendering to access context providers
export const dynamic = 'force-dynamic'
export default function Page() {
  return <BlogPage />
}
