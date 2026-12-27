import { pageMeta } from '@/lib/seo'
import AboutPage from '@/views/AboutPage'

export const metadata = pageMeta(
  "/about",
  "About SimplyPrefab",
  "SimplyPrefab builds turnkey prefab and steel structure homes, terrace floors and commercial buildings across India. 100+ projects since 2012. ISO certified.",
)
// Force dynamic rendering to access context providers
export const dynamic = 'force-dynamic'

export default function Page() {
  return <AboutPage />
}
