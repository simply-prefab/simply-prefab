import { pageMeta } from '@/lib/seo'
import ArchitectureDesignPage from '@/views/services/ArchitectureDesignPage'

export const metadata = pageMeta(
  "/services/architecture-design",
  "Architecture & House Design Services",
  "Floor plans, 3D elevations, structural design and BOQ for prefab and steel structure homes by SimplyPrefab.",
)

// Force dynamic rendering to access context providers
export const dynamic = 'force-dynamic'

export default function Page() {
  return <ArchitectureDesignPage />
}
