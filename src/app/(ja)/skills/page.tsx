import { SkillsPage } from '@/components/views/SkillsPage'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata('ja', 'skills')

export default function Page() {
  return <SkillsPage locale="ja" />
}
