import { useSyncExternalStore } from 'react'
import { askLimits } from '@/ask/config'
import type { LocaleCode } from '@/content/types'
import { readAskEvents, SAVED_MESSAGES, type ChatMessage } from './askProtocol'

const SAVED_MESSAGE_LIMIT = 30
const EMPTY_CHAT: { messages: ChatMessage[]; input: string } = { messages: [], input: '' }

function createMessageId() {
  return Math.random().toString(36).slice(2, 10)
}

function restoreMessages(key: string): ChatMessage[] {
  try {
    const saved = sessionStorage.getItem(key)
    if (!saved) return []
    return SAVED_MESSAGES.parse(JSON.parse(saved)).filter((message) => !message.pending)
  } catch {
    console.warn('Ask AI の会話履歴を復元できませんでした。')
    return []
  }
}

/** 回答を受け取れた質問と回答の組だけを残す。失敗した質問は再送も保存もしない。 */
function answered(messages: ChatMessage[]): ChatMessage[] {
  return messages.filter((message, i) => {
    const reply = message.role === 'user' ? messages[i + 1] : message
    return (
      reply?.role === 'assistant' &&
      !reply.error &&
      !reply.pending &&
      !reply.stopped &&
      reply.content.trim()
    )
  })
}

/** サーバーは利用者の質問だけを使うので、質問だけを送る。 */
function getHistory(messages: ChatMessage[], question: string) {
  const questions = answered(messages)
    .filter((message) => message.role === 'user')
    .map((message) => message.content)
  return [...questions, question]
    .slice(-askLimits.historyMessages)
    .map((content) => ({ role: 'user' as const, content }))
}

// 同じタブでパネルとページが共存しても、送信と履歴の保存は言語ごとに一度だけ行う。
function createChat(locale: LocaleCode) {
  const key = `ask-ai:${locale}:v2`
  const listeners = new Set<() => void>()
  let snapshot = EMPTY_CHAT
  let activeRequest: AbortController | null = null

  function subscribe(listener: () => void) {
    if (listeners.size === 0) {
      snapshot = { messages: restoreMessages(key), input: '' }
    }
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
      if (listeners.size === 0) {
        activeRequest?.abort()
        activeRequest = null
        snapshot = EMPTY_CHAT
      }
    }
  }

  function publish(messages: ChatMessage[], input = snapshot.input) {
    // 入力途中の文と生成中の断片は保存しない。
    if (messages !== snapshot.messages && !messages.at(-1)?.pending) {
      try {
        sessionStorage.setItem(key, JSON.stringify(answered(messages).slice(-SAVED_MESSAGE_LIMIT)))
      } catch {
        console.warn('Ask AI の会話履歴を保存できませんでした。')
      }
    }
    snapshot = { messages, input }
    listeners.forEach((listener) => listener())
  }

  async function ask(raw: string) {
    const question = raw.trim()
    if (!question || activeRequest || raw.length > askLimits.messageChars) return
    const history = getHistory(snapshot.messages, question)
    const controller = new AbortController()
    activeRequest = controller
    const user: ChatMessage = { id: createMessageId(), role: 'user', content: question }
    let answer: ChatMessage = {
      id: createMessageId(),
      role: 'assistant',
      content: '',
      pending: true,
    }
    const previous = [...snapshot.messages, user]
    publish([...previous, answer], '')

    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locale, messages: history }),
        signal: controller.signal,
      })
      for await (const event of readAskEvents(response)) {
        if (controller.signal.aborted) break
        if (event.type === 'sources') {
          const { sources, cached, retrieval } = event
          answer = { ...answer, sources, cached, retrieval }
        } else if (event.type === 'delta') {
          answer = { ...answer, content: answer.content + event.text }
        } else if (event.type === 'error') {
          answer = { ...answer, error: event.code }
          break
        } else {
          break
        }
        publish([...previous, answer])
      }
    } catch {
      if (!controller.signal.aborted) {
        console.warn('Ask AI の回答を受信できませんでした。')
        answer = { ...answer, error: 'network' }
      }
    } finally {
      // リセット後に古いリクエストが完了しても、新しい会話を上書きしない。
      if (activeRequest === controller) {
        activeRequest = null
        publish([...previous, { ...answer, pending: false, stopped: controller.signal.aborted }])
      }
    }
  }

  function reset() {
    activeRequest?.abort()
    activeRequest = null
    publish([], '')
  }

  return {
    subscribe,
    getSnapshot: () => snapshot,
    setInput: (input: string) => publish(snapshot.messages, input),
    ask,
    stop: () => activeRequest?.abort(),
    reset,
  }
}

const CHATS = { ja: createChat('ja'), en: createChat('en') }

export function useAskChat(locale: LocaleCode) {
  const { subscribe, getSnapshot, setInput, ask, stop, reset } = CHATS[locale]
  const { messages, input } = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY_CHAT)
  const isBusy = Boolean(messages.at(-1)?.pending)
  return { messages, input, isBusy, setInput, ask, stop, reset }
}
