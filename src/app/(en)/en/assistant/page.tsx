import { AssistantPage } from '@/components/views/AssistantPage'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata('en', 'assistant')

export default function Page() {
  return <AssistantPage locale="en" />
}
