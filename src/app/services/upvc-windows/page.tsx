import { pageMeta } from '@/lib/seo'
import UPVCWindowsPage from '@/views/services/UPVCWindowsPage'

export const metadata = pageMeta(
  "/services/upvc-windows",
  "UPVC Windows & Doors",
  "Energy-efficient UPVC windows and doors supplied and installed by SimplyPrefab.",
)

// Force dynamic rendering to access context providers
export const dynamic = 'force-dynamic'

export default function Page() {
  return <UPVCWindowsPage />
}
