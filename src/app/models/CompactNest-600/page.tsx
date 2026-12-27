import { pageMeta } from '@/lib/seo'
import TinyEcoStudioPage from '@/views/models/CompactNest600'

export const metadata = pageMeta(
  "/models/CompactNest-600",
  "Compact Home 600 sq ft Prefab Model",
  "Compact 600 sq ft prefab home with efficient layout. See specifications, floor plans and starting price.",
)

export default function Page() {
  return <TinyEcoStudioPage />
}
