import HomePage from '@/views/HomePage'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta(
  '/',
  'Prefab & Steel Structure Homes in India | SimplyPrefab',
  'SimplyPrefab builds turnkey prefab and steel structure homes, terrace floors and commercial buildings across India. 100+ projects since 2012. Book now.',
)

export default function Home() {
  return <HomePage />
}
