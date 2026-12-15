import 'server-only'
import { ApiError, GoogleGenAI } from '@google/genai'
import { embeddingConfig } from '@/ask/config'
import { askConfig } from './config'

/**
 * 公式の Google Gen AI SDK（@google/genai）を使う Gemini API の呼び出し。
 * 無料枠のみ: キーは課金を設定していないプロジェクトのものにする。
 */
export class QuotaExceededError extends Error {}
export class ProviderError extends Error {}

let client: GoogleGenAI | null = null
const ai = () => (client ??= new GoogleGenAI({ apiKey: askConfig.gemini.apiKey }))

const toProviderError = (err: unknown) => {
  if (err instanceof ApiError && err.status === 429) return new QuotaExceededError('gemini 429')
  return new ProviderError(err instanceof Error ? err.message : 'gemini error')
}

/** 訪問者の質問を埋め込む（RETRIEVAL_QUERY）。モデルと次元数は保存済みのベクトルと同じ。 */
export async function embedQuery(text: string): Promise<number[]> {
  try {
    const res = await ai().models.embedContent({
      model: embeddingConfig.model,
      contents: [text],
      config: {
        taskType: 'RETRIEVAL_QUERY',
        outputDimensionality: embeddingConfig.dimensions,
        abortSignal: AbortSignal.timeout(8000),
      },
    })
    const values = res.embeddings?.[0]?.values
    if (!values?.length) throw new ProviderError('empty embedding')
    return values
  } catch (err) {
    throw err instanceof ProviderError ? err : toProviderError(err)
  }
}

export interface ChatTurn {
  role: 'user' | 'model'
  text: string
}

/** 回答の文章を逐次返す。最初の断片より前に QuotaExceededError / ProviderError を投げる。 */
export async function streamAnswer(
  system: string,
  turns: ChatTurn[],
  signal: AbortSignal,
): Promise<AsyncGenerator<string>> {
  let stream: Awaited<ReturnType<GoogleGenAI['models']['generateContentStream']>>
  try {
    stream = await ai().models.generateContentStream({
      model: askConfig.gemini.model,
      contents: turns.map((t) => ({ role: t.role, parts: [{ text: t.text }] })),
      config: {
        systemInstruction: system,
        temperature: 0.2,
        maxOutputTokens: askConfig.gemini.maxOutputTokens,
        automaticContinuation: false,
        abortSignal: signal,
      },
    })
  } catch (err) {
    throw toProviderError(err)
  }
  return (async function* () {
    try {
      let finishReason: string | undefined
      for await (const chunk of stream) {
        finishReason = chunk.candidates?.[0]?.finishReason ?? finishReason
        const text = chunk.text
        if (text) yield text
      }
      // 長さや安全性の理由で途中終了した回答は、完了として扱わない。
      if (finishReason && finishReason !== 'STOP') throw new ProviderError(finishReason)
    } catch (err) {
      throw err instanceof ProviderError ? err : toProviderError(err)
    }
  })()
}
