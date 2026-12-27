import { pageMeta } from '@/lib/seo'
import SkyNestDuplex1600 from '@/views/models/SkyNestDuplex1600'

export const metadata = pageMeta(
  "/models/SkyNest-Duplex-1600",
  "SkyNest Duplex 1600 sq ft Prefab Home",
  "1600 sq ft prefab duplex home. See specifications, floor plans and starting price.",
)

export default function Page() {
  return <SkyNestDuplex1600 />
}
