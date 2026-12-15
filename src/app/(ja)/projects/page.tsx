import { ProjectsPage } from '@/components/views/ProjectsPage'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata('ja', 'projects')

export default function Page() {
  return <ProjectsPage locale="ja" />
}
