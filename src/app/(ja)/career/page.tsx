import { CareerPage } from '@/components/views/CareerPage'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata('ja', 'career')

export default function Page() {
  return <CareerPage locale="ja" />
}
