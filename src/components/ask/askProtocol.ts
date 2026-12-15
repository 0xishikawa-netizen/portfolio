import * as z from 'zod/mini'
import type { AskErrorCode, AskEvent, AskSource } from '@/ask/config'

const ERROR_CODE = z.enum([
  'invalid',
  'too-large',
  'forbidden',
  'not-configured',
  'disabled',
  'region',
  'rate-limited',
  'quota',
  'provider-error',
] satisfies AskErrorCode[])

const SOURCES = z.array(
  z.object({
    n: z.number(),
    id: z.string(),
    title: z.string(),
    // 保存済みの参照元もサイト内のパスに限定する。
    href: z.string().check(z.regex(/^\/(?!\/)[^\\\s]*$/)),
    score: z.number(),
  }) satisfies z.ZodMiniType<AskSource>,
)
const RETRIEVAL = z.enum(['vector', 'keyword'])

const ASK_EVENT = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('sources'),
    sources: SOURCES,
    cached: z.boolean(),
    retrieval: RETRIEVAL,
  }),
  z.object({ type: z.literal('delta'), text: z.string() }),
  z.object({ type: z.literal('error'), code: ERROR_CODE }),
  z.object({ type: z.literal('done') }),
])

export const SAVED_MESSAGES = z.array(
  z.object({
    id: z.string(),
    role: z.enum(['user', 'assistant']),
    content: z.string(),
    sources: z.optional(SOURCES),
    cached: z.optional(z.boolean()),
    retrieval: z.optional(RETRIEVAL),
    error: z.optional(z.union([ERROR_CODE, z.literal('network')])),
    stopped: z.optional(z.boolean()),
    pending: z.optional(z.boolean()),
  }),
)

export type ChatMessage = z.infer<typeof SAVED_MESSAGES>[number]

export async function* readAskEvents(response: Response): AsyncGenerator<AskEvent> {
  if (!response.ok || !response.body) {
    const failure = z
      .object({ error: ERROR_CODE })
      .safeParse(await response.json().catch(() => null))
    yield { type: 'error', code: failure.success ? failure.data.error : 'provider-error' }
    return
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let finished = false
  try {
    for (;;) {
      const { value, done } = await reader.read()
      // チャンク境界は文字や行の途中にも来る。末尾の改行がなくても最終行を処理する。
      buffer += decoder.decode(value, { stream: !done })
      const lines = buffer.split('\n')
      buffer = done ? '' : (lines.pop() ?? '')
      for (const line of lines) {
        if (!line.trim()) continue
        const event = ASK_EVENT.parse(JSON.parse(line))
        finished ||= event.type === 'done' || event.type === 'error'
        yield event
      }
      if (done) break
    }
    // 完了の通知がないまま切れた回答は、途中までとして扱う。
    if (!finished) yield { type: 'error', code: 'provider-error' }
  } finally {
    reader.releaseLock()
  }
}
