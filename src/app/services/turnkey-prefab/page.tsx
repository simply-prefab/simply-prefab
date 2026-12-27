import { pageMeta } from '@/lib/seo'
import TurnkeyPrefabPage from '@/views/services/TurnkeyPrefabPage'

export const metadata = pageMeta(
  "/services/turnkey-prefab",
  "Turnkey Prefab House Construction in India",
  "Turnkey prefab construction from steel structure to finishing: walls, roof, waterproofing, doors, windows, electrical, plumbing, tiles and painting.",
)

// Force dynamic rendering to access context providers
export const dynamic = 'force-dynamic'

export default function Page() {
  return <TurnkeyPrefabPage />
}
