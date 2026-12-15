import { ProfilePage } from '@/components/views/ProfilePage'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata('en', 'profile')

export default function Page() {
  return <ProfilePage locale="en" />
}
