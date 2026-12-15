import 'server-only'
import { createHash } from 'node:crypto'
import { z } from 'zod'
import {
  askLimits,
  retrievalTopK,
  type AskErrorCode,
  type AskEvent,
  type AskSource,
} from '@/ask/config'
import embeddingsEn from '@/ask/data/embeddings.en.json'
import embeddingsJa from '@/ask/data/embeddings.ja.json'
import { getKnowledge } from '@/ask/knowledge'
import {
  freshVectors,
  keywordSearch,
  vectorSearch,
  type EmbeddingStore,
  type Retrieved,
} from '@/ask/retrieval'
import type { LocaleCode } from '@/content/types'
import { askConfig, isConfigured } from './config'
import { embedQuery, QuotaExceededError, streamAnswer, type ChatTurn } from './gemini'
import { clientIp, hashKey, isBlockedRegion, isSameOrigin, redact } from './guard'
import { questionBlock, systemPrompt } from './prompt'
import { reserve, tripBreaker } from './quota'
import { getValues, setValue } from './store'

const stores: Record<LocaleCode, EmbeddingStore> = {
  ja: embeddingsJa as EmbeddingStore,
  en: embeddingsEn as EmbeddingStore,
}

const message = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string().trim().min(1),
})

export const askInput = z.object({
  locale: z.enum(['ja', 'en']),
  messages: z
    .array(message)
    .min(1)
    .max(askLimits.historyMessages)
    .refine((m) => m.at(-1)?.role === 'user', 'last message must be from the user')
    .refine(
      (m) =>
        m.filter((x) => x.role === 'user').every((x) => x.content.length <= askLimits.messageChars),
      'message too long',
    ),
})

const statusFor: Record<AskErrorCode, number> = {
  invalid: 400,
  'too-large': 413,
  forbidden: 403,
  'not-configured': 503,
  disabled: 503,
  region: 451,
  'rate-limited': 429,
  quota: 429,
  'provider-error': 502,
}

const headers = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
const fail = (code: AskErrorCode) =>
  Response.json({ error: code }, { status: statusFor[code], headers })

const toSources = (hits: Retrieved[]): AskSource[] =>
  hits.map((h, i) => ({
    n: i + 1,
    id: h.chunk.id,
    title: h.chunk.title,
    href: h.chunk.href,
    score: Math.round(h.score * 1000) / 1000,
  }))

async function retrieve(locale: LocaleCode, query: string) {
  // 使えるベクトルが1件もなければ、Embedding の無料枠を消費しない。
  if (freshVectors(locale, stores[locale]).length > 0) {
    try {
      const vector = await embedQuery(query)
      const hits = vectorSearch(locale, stores[locale], vector, retrievalTopK)
      return { hits, mode: 'vector' as const }
    } catch (err) {
      // 提供元の枠切れは公開している仕様どおり停止する。一時的な障害はキーワード検索で続ける。
      if (err instanceof QuotaExceededError) throw err
    }
  }
  return { hits: keywordSearch(locale, query, retrievalTopK), mode: 'keyword' as const }
}

/** 公開内容が変わったら、古い回答のキャッシュを使わないための版。 */
const knowledgeVersion = (locale: LocaleCode) =>
  getKnowledge(locale)
    .map((chunk) => chunk.hash)
    .join('')

function ndjson(producer: (send: (e: AskEvent) => void) => Promise<void>): Response {
  const encoder = new TextEncoder()
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (e: AskEvent) => controller.enqueue(encoder.encode(`${JSON.stringify(e)}\n`))
      try {
        await producer(send)
      } catch {
        send({ type: 'error', code: 'provider-error' })
      } finally {
        controller.close()
      }
    },
  })
  return new Response(body, {
    headers: {
      ...headers,
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      'X-Accel-Buffering': 'no',
    },
  })
}

export async function handleAsk(request: Request): Promise<Response> {
  // 1) 同一オリジンのみ、本文サイズの上限、厳密なスキーマ。
  if (!isSameOrigin(request.headers)) return fail('forbidden')
  const raw = await request.text()
  if (new TextEncoder().encode(raw).length > askLimits.bodyBytes) return fail('too-large')
  let json: unknown
  try {
    json = JSON.parse(raw)
  } catch {
    return fail('invalid')
  }
  const parsed = askInput.safeParse(json)
  if (!parsed.success) return fail('invalid')
  const { locale, messages } = parsed.data

  // 2) 利用可否: 緊急停止、設定、地域（無料枠の規約）。
  if (!askConfig.enabled) return fail('disabled')
  if (!isConfigured()) return fail('not-configured')
  if (isBlockedRegion(request.headers)) return fail('region')

  // 3) 個人情報や秘密情報に見える文字列は、サーバーの外に出す前にマスクする。
  // 回答側の発言はブラウザで書き換えられるため使わない。利用者の質問だけを引き継ぐ。
  const asked = messages.filter((m) => m.role === 'user').map((m) => m.content)
  // 全角などは正規化で長くなることがあるため、正規化した長さでも上限を確かめる。
  if (asked.some((text) => text.normalize('NFKC').length > askLimits.messageChars))
    return fail('invalid')
  const questions = asked.map((text) => redact(text).text)
  const question = questions.at(-1)!
  const earlier = questions.slice(0, -1)
  const isFirstQuestion = earlier.length === 0

  // 4) 最初の質問（候補の質問など）はキャッシュする。ヒットした場合は枠を消費しない。
  const cacheKey = `ask:cache:${createHash('sha256')
    .update(
      [locale, askConfig.gemini.model, knowledgeVersion(locale), question.normalize('NFKC')]
        .join('\n')
        .toLowerCase(),
    )
    .digest('hex')}`
  if (isFirstQuestion) {
    try {
      const [cached] = await getValues([cacheKey])
      if (cached) {
        const { sources, text, retrieval } = JSON.parse(cached) as {
          sources: AskSource[]
          text: string
          retrieval: 'vector' | 'keyword'
        }
        return ndjson(async (send) => {
          send({ type: 'sources', sources, retrieval, cached: true })
          send({ type: 'delta', text })
          send({ type: 'done', model: askConfig.gemini.model })
        })
      }
    } catch {
      return fail('provider-error')
    }
  }

  // 5) 訪問者ごとと全体の永続的な上限（Upstash Redis。複数のサーバーレス実行環境で共有）。
  let reservation: Awaited<ReturnType<typeof reserve>>
  try {
    reservation = await reserve(hashKey(clientIp(request.headers)))
  } catch {
    return fail('provider-error')
  }
  if (!reservation.ok) return fail(reservation.reason)

  // 6) 検索。続きの質問には直前の質問を加え、「もっと詳しく」でも文脈が見つかるようにする。
  const prevUser = earlier.at(-1)
  let retrieved: Awaited<ReturnType<typeof retrieve>>
  try {
    retrieved = await retrieve(locale, prevUser ? `${prevUser}\n${question}` : question)
  } catch (err) {
    await reservation.release().catch(() => {})
    if (err instanceof QuotaExceededError) {
      await tripBreaker().catch(() => {})
      return fail('quota')
    }
    return fail('provider-error')
  }
  const { hits, mode } = retrieved

  // 7) 生成。履歴はプレーンテキストで、参照情報は最新の質問にだけ付ける。
  const chat: ChatTurn[] = [{ role: 'user', text: questionBlock(question, hits, earlier) }]
  let stream: AsyncGenerator<string>
  try {
    stream = await streamAnswer(systemPrompt(locale), chat, request.signal)
  } catch (err) {
    await reservation.release().catch(() => {})
    if (err instanceof QuotaExceededError) {
      await tripBreaker().catch(() => {})
      return fail('quota')
    }
    return fail('provider-error')
  }

  const sources = toSources(hits)
  return ndjson(async (send) => {
    send({ type: 'sources', sources, retrieval: mode, cached: false })
    let text = ''
    try {
      for await (const delta of stream) {
        text += delta
        send({ type: 'delta', text: delta })
      }
    } catch (err) {
      if (err instanceof QuotaExceededError) await tripBreaker().catch(() => {})
      send({ type: 'error', code: err instanceof QuotaExceededError ? 'quota' : 'provider-error' })
      return
    }
    if (!text.trim()) {
      send({ type: 'error', code: 'provider-error' })
      return
    }
    send({ type: 'done', model: askConfig.gemini.model })
    if (isFirstQuestion) {
      await setValue(
        cacheKey,
        JSON.stringify({ sources, text, retrieval: mode }),
        askConfig.cacheTtlSeconds,
      ).catch(() => {})
    }
  })
}
