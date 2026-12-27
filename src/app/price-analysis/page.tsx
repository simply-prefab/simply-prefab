import { pageMeta } from '@/lib/seo'
import PriceAnalysisPage from '@/views/PriceAnalysisPage'

export const metadata = pageMeta(
  "/price-analysis",
  "Prefab House Cost Calculator",
  "Estimate the cost of your prefab or steel structure home and compare it with conventional construction.",
)
export const dynamic = 'force-dynamic'
export default function Page() {
  return <PriceAnalysisPage />
}
