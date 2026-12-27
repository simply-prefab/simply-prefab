import { pageMeta } from '@/lib/seo'
import AllModelsPage from '@/views/AllModelsPage'

export const metadata = pageMeta(
  "/models",
  "Prefab Home Models & Prices",
  "Browse SimplyPrefab prefab home models from 600 to 2200 sq ft with starting prices, floor plans and 3D views.",
)
export const dynamic = 'force-dynamic'
export default function Page() {
  return <AllModelsPage />
}
