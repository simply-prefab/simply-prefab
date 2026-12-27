import { pageMeta } from '@/lib/seo'
import PrefabPentHousePage from '@/views/services/PrefabPentHousePage'

export const metadata = pageMeta(
  "/services/prefab-penthouse",
  "Prefab Penthouse on Existing Building",
  "Add a lightweight steel prefab penthouse or rooftop floor to your existing building, built fast with minimal disruption by SimplyPrefab.",
)

// Add this line to force dynamic rendering
export const dynamic = 'force-dynamic'

export default function Page() {
  return <PrefabPentHousePage />
}
