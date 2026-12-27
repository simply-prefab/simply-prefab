import { pageMeta } from '@/lib/seo'
import WaterProofingPage from '@/views/services/WaterProofingPage'

export const metadata = pageMeta(
  "/services/waterproofing",
  "Roof & Terrace Waterproofing Services",
  "Professional roof, terrace and wall waterproofing for prefab and conventional buildings by SimplyPrefab.",
)

// Force dynamic rendering to access context providers
export const dynamic = 'force-dynamic'

export default function Page() {
  return <WaterProofingPage />
}
