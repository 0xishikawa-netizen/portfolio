import { HomePage } from '@/components/views/HomePage'
import { buildMetadata } from '@/lib/metadata'

export const metadata = buildMetadata({ locale: 'en', path: '/' })

export default function Page() {
  return <HomePage locale="en" />
}
