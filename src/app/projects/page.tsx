import { pageMeta } from '@/lib/seo'
import ProjectsPage from '@/views/ProjectsPage'

export const metadata = pageMeta(
  "/projects",
  "Completed Prefab Projects",
  "Homes, villas, resorts and commercial prefab and steel structure projects delivered by SimplyPrefab across India.",
)
export const dynamic = 'force-dynamic'
export default function Page() {
  return <ProjectsPage />
}
