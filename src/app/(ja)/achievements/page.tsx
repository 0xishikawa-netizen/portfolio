import { AchievementsPage } from '@/components/views/AchievementsPage'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata('ja', 'achievements')

export default function Page() {
  return <AchievementsPage locale="ja" />
}
