import { pageMeta } from '@/lib/seo'
import TriLevelModern from '@/views/models/TriLevelModern'

export const metadata = pageMeta(
  "/models/TriLevel-Modern",
  "TriLevel Modern Prefab Villa",
  "Modern tri-level prefab villa. See specifications, floor plans and starting price.",
)

export default function Page() {
  return <TriLevelModern />
}
