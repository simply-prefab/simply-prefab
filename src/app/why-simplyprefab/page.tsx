import { pageMeta } from '@/lib/seo'
import WhySimplyPrefabPage from '@/views/WhySimplyPrefabPage'

export const metadata = pageMeta(
  "/why-simplyprefab",
  "Why Choose SimplyPrefab",
  "Clear quotations, agreed payment terms, a 10-year structural warranty and 100+ completed projects. See how SimplyPrefab works.",
)
export const dynamic = 'force-dynamic'
export default function Page() {
  return <WhySimplyPrefabPage />
}
