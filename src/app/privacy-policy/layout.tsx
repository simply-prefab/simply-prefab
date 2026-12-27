import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta(
  "/privacy-policy",
  "Privacy Policy | SimplyPrefab",
  "How SimplyPrefab and Prefabulous Homez LLP collect, use and protect the personal information you share through this website.",
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
