import type { AskErrorCode } from '@/ask/config'

export interface AskWidgetCopy {
  name: string
  close: string
  title: string
  subtitle: string
  intro: string
  suggestionsTitle: string
  suggestions: string[]
  placeholder: string
  send: string
  stop: string
  reset: string
  you: string
  assistant: string
  thinking: string
  privacy: string
  sourcesTitle: string
  cachedNote: string
  keywordNote: string
  howItWorks: string
  stopped: string
  errors: Record<AskErrorCode | 'network', string>
}

export interface AskDetailSection {
  id: string
  title: string
  lead?: string
  items?: string[]
  pairs?: { term: string; detail: string }[]
  steps?: string[]
  code?: string
}

export interface AskDetailCopy {
  title: string
  lead: string
  tryIt: string
  sections: AskDetailSection[]
}

export interface AskContent {
  widget: AskWidgetCopy
  detail: AskDetailCopy
}
