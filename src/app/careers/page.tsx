import { pageMeta } from '@/lib/seo'
import CareersPage from '@/views/CareersPage'

export const metadata = pageMeta(
  "/careers",
  "Careers at SimplyPrefab",
  "Join SimplyPrefab and build India's prefab construction future. See open roles in engineering, sales and site execution.",
)
export const dynamic = 'force-dynamic'
export default function Page() {
  return <CareersPage />
}
