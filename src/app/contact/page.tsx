import { pageMeta } from '@/lib/seo'
import ContactPage from '@/views/ContactPage'

export const metadata = pageMeta(
  "/contact",
  "Contact SimplyPrefab | Book a Prefab Consultation",
  "Book a paid prefab consultation with SimplyPrefab. Share your floor plan, site location and total area. Offices in Hyderabad and Singapore.",
)

// Force dynamic rendering to access context providers
export const dynamic = 'force-dynamic'
export default function Page() {
  return <ContactPage />
}
