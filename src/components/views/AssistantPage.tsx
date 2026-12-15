import { AskAiInline } from '@/components/ask/AskAiInline'
import { PageBody, PageHeader } from '@/components/ui/primitives'
import type { LocaleCode } from '@/content/types'
import { getAskContent } from '@/lib/ask'
import { getContent } from '@/lib/i18n'

export function AssistantPage({ locale }: { locale: LocaleCode }) {
  const { assistant } = getContent(locale)
  return (
    <PageBody>
      <PageHeader title={assistant.title} lead={assistant.lead} />
      <AskAiInline locale={locale} copy={getAskContent(locale).widget} />
    </PageBody>
  )
}
