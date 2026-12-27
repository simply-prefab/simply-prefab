import { pageMeta } from '@/lib/seo'
import RoofDeckModern1500 from '@/views/models/RoofDeckModern1500'

export const metadata = pageMeta(
  "/models/RoofDeck-Modern-1500",
  "RoofDeck Modern 1500 sq ft Prefab Home",
  "1500 sq ft modern prefab home with roof deck. See specifications, floor plans and starting price.",
)

export default function Page() {
  return <RoofDeckModern1500 />
}
