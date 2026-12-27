import { pageMeta } from '@/lib/seo'
import MEPSolutionsPage from '@/views/services/MEPSolutionsPage'

export const metadata = pageMeta(
  "/services/mep-solutions",
  "MEP Solutions: Electrical & Plumbing",
  "Mechanical, electrical and plumbing design and installation for prefab homes and buildings by SimplyPrefab.",
)

// Force dynamic rendering to access context providers
export const dynamic = 'force-dynamic'

export default function Page() {
  return <MEPSolutionsPage />
}
