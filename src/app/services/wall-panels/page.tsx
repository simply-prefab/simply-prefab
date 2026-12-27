import { pageMeta } from '@/lib/seo'
import WallPanelsPage from '@/views/services/WallPanelsPage'

export const metadata = pageMeta(
  "/services/wall-panels",
  "Prefab Wall Panels (AAC & Fiber Cement)",
  "Lightweight, fast-install prefab wall panels for homes and commercial buildings. Supply and installation by SimplyPrefab.",
)

// Force dynamic rendering to access context providers
export const dynamic = 'force-dynamic'

export default function Page() {
  return <WallPanelsPage />
}
