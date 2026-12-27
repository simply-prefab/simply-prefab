import { FaqJsonLd } from '@/components/FaqJsonLd'
import { enTranslations } from '@/translations/en'
import { pageMeta } from '@/lib/seo'
import FAQsPage from '@/views/FAQsPage'

export const metadata = pageMeta(
  "/faqs",
  "Prefab Construction FAQs",
  "Answers about prefab home cost, timelines, strength, approvals, payments and warranty from SimplyPrefab.",
)
export const dynamic = 'force-dynamic'
export default function Page() {
  return (
    <>
      <FaqJsonLd faqs={Object.values(enTranslations.faqsPage.faqs)} />
      <FAQsPage />
    </>
  )
}
