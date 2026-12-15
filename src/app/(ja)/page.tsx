import { HomePage } from '@/components/views/HomePage'
import { buildMetadata } from '@/lib/metadata'

export const metadata = buildMetadata({ locale: 'ja', path: '/' })

export default function Page() {
  return <HomePage locale="ja" />
}
