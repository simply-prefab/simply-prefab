import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta(
  "/products",
  "Prefab Building Materials & Systems | SimplyPrefab",
  "Steel structure, wall and roof panels, waterproofing, doors, windows and finishes used in SimplyPrefab turnkey prefab projects across India.",
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
