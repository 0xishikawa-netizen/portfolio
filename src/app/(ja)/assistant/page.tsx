import { AssistantPage } from '@/components/views/AssistantPage'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata('ja', 'assistant')

export default function Page() {
  return <AssistantPage locale="ja" />
}
