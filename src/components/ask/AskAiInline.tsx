'use client'

import { ChatView, type AskAiProps } from './ChatView'
import { useAskChat } from './useAskChat'

export function AskAiInline({ locale, copy }: AskAiProps) {
  const chat = useAskChat(locale)

  return (
    <section
      aria-label={copy.title}
      className="relative mt-4 w-full min-w-0 border border-line-strong bg-surface-raised"
    >
      <ChatView locale={locale} copy={copy} chat={chat} />
    </section>
  )
}
