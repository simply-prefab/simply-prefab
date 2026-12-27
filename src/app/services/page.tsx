import { pageMeta } from '@/lib/seo'
import ServicesPage from '@/views/ServicesPage'

export const metadata = pageMeta(
  "/services",
  "Prefab Construction Services",
  "Turnkey prefab homes, prefab penthouses, wall panels, UPVC windows, MEP, waterproofing and architecture design services by SimplyPrefab.",
)

// Force dynamic rendering to access context providers
export const dynamic = 'force-dynamic'

export default function Page() {
  return <ServicesPage />
}
