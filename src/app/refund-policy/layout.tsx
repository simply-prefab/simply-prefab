import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta(
  "/refund-policy",
  "Cancellation & Refund Policy | SimplyPrefab",
  "Cancellation, rescheduling and refund rules for paid SimplyPrefab consultations, including timelines and non-refundable cases.",
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
