import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta(
  "/terms-and-conditions",
  "Terms & Conditions | SimplyPrefab",
  "Terms for using the SimplyPrefab website and booking consultation services with Prefabulous Homez LLP.",
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
