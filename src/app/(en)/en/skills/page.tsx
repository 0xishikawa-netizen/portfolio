import { SkillsPage } from '@/components/views/SkillsPage'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata('en', 'skills')

export default function Page() {
  return <SkillsPage locale="en" />
}
